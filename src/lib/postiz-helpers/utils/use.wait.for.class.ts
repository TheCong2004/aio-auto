import { useEffect, useState } from 'react';

export const useWaitForClass = (className: string) => {
  const [found, setFound] = useState(false);

  useEffect(() => {
    const check = () => {
      if (document.getElementsByClassName(className).length > 0) {
        setFound(true);
        return true;
      }
      return false;
    };

    if (check()) return;

    const interval = setInterval(() => {
      if (check()) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [className]);

  return found;
};
