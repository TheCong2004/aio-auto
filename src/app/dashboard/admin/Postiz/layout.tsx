import { ReactNode } from 'react';
import { PostizClientLayout } from './postiz-client-layout';

export default function PostizLayout({ children }: { children: ReactNode }) {
  return <PostizClientLayout>{children}</PostizClientLayout>;
}
