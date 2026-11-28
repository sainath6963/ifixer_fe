import { createContext, useContext } from 'react';

export const MotionContext = createContext({
  enabled: false,
  reduced: false,
  paused: false,
  toggle: () => {},
});

export const useMotion = () => useContext(MotionContext);
