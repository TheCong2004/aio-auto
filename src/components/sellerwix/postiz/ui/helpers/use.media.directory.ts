'use client';

import { useCallback } from 'react';

export const useMediaDirectory = () => {
  const set = useCallback((path: string) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return path;
  }, []);

  return { set };
};
