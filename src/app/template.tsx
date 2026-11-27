import type { ReactNode } from 'react';
import { PageEnter } from '@/animations/PageEnter';

export default function Template({ children }: { children: ReactNode }) {
  return <PageEnter>{children}</PageEnter>;
}
