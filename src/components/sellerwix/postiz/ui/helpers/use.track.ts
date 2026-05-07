'use client';

import { useCallback } from 'react';

/**
 * Hook for tracking events
 * Mock implementation to resolve build errors
 */
export const useTrack = () => {
  return useCallback(async (event: string, params?: any) => {
    console.log('Track event:', event, params);
    return Promise.resolve();
  }, []);
};
