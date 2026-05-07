'use client';

import { useCallback } from 'react';

const translations: Record<string, string> = {
  'no_channels': 'No channels yet',
  'connect_your_accounts': 'Connect your accounts',
  'add_provider': 'Add Provider',
  'launches': 'Launches',
  'settings': 'Settings',
  'analytics': 'Analytics',
  'agents': 'Agents',
};

/**
 * Translation hook for getting translated strings
 * Supports fallback strings if translation not found
 */
export const useT = () => {
  return useCallback((key: string, fallback: string = key, params?: any): string => {
    let translation = translations[key] || fallback;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        translation = translation.replace(`{{${k}}}`, String(v));
      });
    }
    return translation;
  }, []);
};

export const t = (key: string, fallback: string = key, params?: any): string => {
  let translation = translations[key] || fallback;
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      translation = translation.replace(`{{${k}}}`, String(v));
    });
  }
  return translation;
};
export const useTranslationSettings = () => {
  return {
    dir: () => 'ltr',
    on: (event: string, callback: (lng: string) => void) => {
      // Mock event listener
    },
  };
};
