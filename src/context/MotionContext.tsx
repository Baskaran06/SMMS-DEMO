import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface MotionContextValue {
  paused: boolean;
  prefersReduced: boolean;
  togglePaused: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  paused: false,
  prefersReduced: false,
  togglePaused: () => {},
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const paused = prefersReduced || userPaused;

  return (
    <MotionContext.Provider
      value={{
        paused,
        prefersReduced,
        togglePaused: () => setUserPaused((p) => !p),
      }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
