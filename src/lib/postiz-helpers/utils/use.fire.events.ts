import { useCallback } from 'react';

export interface FireEventOptions {
  name: string;
  payload?: any;
}

/**
 * Hook for firing custom events
 * Can be used for analytics, logging, or other event-driven functionality
 * Accepts either a string or FireEventOptions object
 */
export const useFireEvents = () => {
  return useCallback((event: FireEventOptions | string) => {
    // Dispatch custom event
    if (typeof window !== 'undefined') {
      const eventName = typeof event === 'string' ? event : event.name;
      const payload = typeof event === 'string' ? undefined : event.payload;
      
      const customEvent = new CustomEvent(eventName, {
        detail: payload,
      });
      window.dispatchEvent(customEvent);
    }
  }, []);
};

/**
 * Function to fire events directly
 */
export const fireEvent = (event: FireEventOptions | string) => {
  if (typeof window !== 'undefined') {
    const eventName = typeof event === 'string' ? event : event.name;
    const payload = typeof event === 'string' ? undefined : event.payload;
    
    const customEvent = new CustomEvent(eventName, {
      detail: payload,
    });
    window.dispatchEvent(customEvent);
  }
};
