import { useEffect, useState } from 'react';

export function useMediaCapability() {
  const [capability, setCapability] = useState({
    isMobile: false,
    isFinePointer: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const update = () => {
      setCapability({
        isMobile: mobileQuery.matches,
        isFinePointer: pointerQuery.matches && !mobileQuery.matches,
      });
    };

    update();
    mobileQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);

    return () => {
      mobileQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
    };
  }, []);

  return capability;
}
