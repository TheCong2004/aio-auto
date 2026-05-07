'use client';

import { initMockApi } from '@/components/sellerwix/postiz/lib/mock-api';

// Initialize immediately when component mounts
if (process.env.NEXT_PUBLIC_DEV_MODE_BYPASS === 'true') {
  if (typeof window !== 'undefined') {
    initMockApi();
  }
}

export function MockApiProvider({ children }: { children: React.ReactNode }) {
  // Already initialized above
  return <>{children}</>;
}
