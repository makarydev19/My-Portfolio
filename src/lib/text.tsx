import { Fragment } from 'react';

const CJK = /([぀-ヿ㐀-䶿一-鿿]+)/;

/** Wraps Japanese runs in <span lang="ja"> (DESIGN.md §7.1). */
export function withLang(text: string) {
  return text.split(CJK).map((part, i) =>
    CJK.test(part) ? (
      <span key={i} lang='ja'>
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** WCAG relative luminance contrast between two hex colours. */
export function contrast(a: string, b: string) {
  const lum = (hex: string) => {
    const n = hex.replace('#', '');
    const [r, g, bl] = [0, 2, 4].map(i => {
      const c = parseInt(n.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
