'use client';

import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useCallback, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { cn } from '@/lib/cn';
import { bezier } from '@/lib/motion';

type Field = 'name' | 'email' | 'phone' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY: Values = { name: '', email: '', phone: '', message: '' };
const EASE = bezier('outQuart');

function validate(field: Field, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case 'name':
      return v ? undefined : 'Enter your name.';
    case 'email':
      if (!v) return 'Enter your email address.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? undefined : 'Enter an email address like name@example.com.';
    case 'phone':
      return !v || /^[+()\-\s\d.]{6,}$/.test(v) ? undefined : 'Enter a phone number, or leave it empty.';
    case 'message':
      if (!v) return 'Write a short message.';
      return v.length >= 10 ? undefined : 'Your message needs at least 10 characters.';
  }
}

/**
 * Contact form (DESIGN.md §3.2.6). Posts JSON to Formspree exactly like v1; phone is optional.
 * Blur-first validation, errors clear as you type, focus moves to the first invalid field.
 * Without JS it still posts natively to the same endpoint.
 */
export function ContactForm({
  endpoint,
  messages,
  fallbackEmail,
}: {
  endpoint: string;
  messages: { success: string; error: string };
  fallbackEmail: string;
}) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const reduced = useReducedMotion();

  // The success panel mounts only after the form's exit animation (AnimatePresence mode="wait"),
  // so focus it when it actually attaches. An effect on `status` ran while the form was still
  // exiting, found no heading, and focus fell back to <body> once the submit button unmounted.
  const successRef = useCallback((node: HTMLHeadingElement | null) => {
    node?.focus();
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as Field;
    setValues(v => ({ ...v, [name]: e.target.value }));
    if (errors[name]) setErrors(err => ({ ...err, [name]: undefined }));
  };

  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as Field;
    const value = e.target.value;
    if (!value && name !== 'email') return; // don't nag on a quick tab-through
    setErrors(err => ({ ...err, [name]: validate(name, value) }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const next: Errors = {};
    (Object.keys(values) as Field[]).forEach(f => {
      const msg = validate(f, values[f]);
      if (msg) next[f] = msg;
    });
    setErrors(next);
    const firstInvalid = (['name', 'email', 'phone', 'message'] as Field[]).find(f => next[f]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const gotcha = (form.elements.namedItem('_gotcha') as HTMLInputElement | null)?.value ?? '';
    setStatus('submitting');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, _gotcha: gotcha }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || data.ok === false) throw new Error(`Formspree responded ${res.status}`);
      setValues(EMPTY);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const fade = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -12 },
        transition: { duration: 0.3, ease: EASE },
      };

  const input =
    'block w-full rounded-[8px] border border-ink/15 bg-paper-2 px-4 text-base text-ink placeholder:text-ink-mute/70 transition-colors duration-150 focus:border-lilac-ink focus:outline-2 focus:outline-offset-0 focus:outline-lilac-ink aria-invalid:border-error-paper';

  const fieldEl = (name: Field, label: string, opts: { type?: string; autoComplete: string; optional?: boolean; area?: boolean; full?: boolean }) => {
    const errId = `${name}-error`;
    const common = {
      id: name,
      name,
      value: values[name],
      onChange,
      onBlur,
      autoComplete: opts.autoComplete,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? errId : undefined,
      required: !opts.optional,
      'data-cursor': 'hidden',
    } as const;
    return (
      <div data-anim='form-field' className={cn(opts.full && 'sm:col-span-2')}>
        <label htmlFor={name} className='t-mono-s mb-2 flex items-baseline justify-between text-ink-mute'>
          <span>{label}</span>
          {opts.optional ? <span className='normal-case tracking-normal'>Optional</span> : null}
        </label>
        {opts.area ? (
          <textarea {...common} rows={5} minLength={10} className={cn(input, 'min-h-[140px] resize-y py-4')} />
        ) : (
          <input {...common} type={opts.type ?? 'text'} className={cn(input, 'h-14')} />
        )}
        {errors[name] ? (
          <p id={errId} className='mt-2 text-sm text-error-paper'>
            {errors[name]}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <AnimatePresence mode='wait' initial={false}>
      {status === 'success' ? (
        <m.div key='success' role='status' {...fade} className='rounded-[16px] border border-ink/15 bg-paper-2 p-8'>
          <h3 ref={successRef} tabIndex={-1} className='t-h3 text-ink outline-none'>
            {messages.success}
          </h3>
          <button
            type='button'
            onClick={() => setStatus('idle')}
            className='mt-6 inline-flex min-h-11 items-center font-medium text-lilac-ink'
          >
            <span className='link-u link-u--static'>Send another</span>
          </button>
        </m.div>
      ) : (
        <m.form
          key='form'
          ref={formRef}
          {...fade}
          action={endpoint}
          method='POST'
          noValidate
          onSubmit={onSubmit}
          aria-label='Contact form'
          className='grid grid-cols-1 gap-5 sm:grid-cols-2'
        >
          {status === 'error' ? (
            <p role='alert' className='rounded-[8px] border border-error-paper/40 bg-error-paper/5 p-4 text-sm text-error-paper sm:col-span-2'>
              {messages.error.split(fallbackEmail)[0]}
              <a href={`mailto:${fallbackEmail}`} className='underline underline-offset-2'>
                {fallbackEmail}
              </a>
              {messages.error.split(fallbackEmail)[1] ?? ''}
            </p>
          ) : null}
          {fieldEl('name', 'Name', { autoComplete: 'name' })}
          {fieldEl('email', 'Email', { type: 'email', autoComplete: 'email' })}
          {fieldEl('phone', 'Phone', { type: 'tel', autoComplete: 'tel', optional: true, full: true })}
          {fieldEl('message', 'Message', { autoComplete: 'off', area: true, full: true })}
          <div aria-hidden='true' className='absolute -left-[9999px] h-px w-px overflow-hidden'>
            <label htmlFor='_gotcha'>Leave this field empty</label>
            <input id='_gotcha' name='_gotcha' type='text' tabIndex={-1} autoComplete='off' defaultValue='' />
          </div>
          <div data-anim='form-field' className='sm:col-span-2'>
            <button
              type='submit'
              data-magnetic=''
              disabled={status === 'submitting'}
              className='inline-flex h-14 w-full items-center justify-center rounded-full bg-ink text-base font-medium text-paper transition-opacity duration-150 disabled:cursor-progress disabled:opacity-70'
            >
              <span data-magnetic-label='' className='relative block h-[1.5em] overflow-hidden'>
                <AnimatePresence mode='popLayout' initial={false}>
                  <m.span
                    key={status === 'submitting' ? 'sending' : 'send'}
                    className='block'
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    {status === 'submitting' ? 'Sending…' : 'Send message'}
                  </m.span>
                </AnimatePresence>
              </span>
            </button>
          </div>
        </m.form>
      )}
    </AnimatePresence>
  );
}
