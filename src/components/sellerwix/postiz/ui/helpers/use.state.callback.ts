import { useCallback, useEffect, useRef, useState } from 'react';

export function useStateCallback<T>(initialState: T): [T, (state: T | ((prev: T) => T), cb?: (state: T) => void) => void] {
  const [state, setState] = useState(initialState);
  const cbRef = useRef<((state: T) => void) | null>(null);

  const setStateCallback = useCallback((newState: T | ((prev: T) => T), cb?: (state: T) => void) => {
    cbRef.current = cb || null;
    setState(newState);
  }, []);

  useEffect(() => {
    if (cbRef.current) {
      cbRef.current(state);
      cbRef.current = null;
    }
  }, [state]);

  return [state, setStateCallback];
}
