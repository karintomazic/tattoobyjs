"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface LoadErrorContextValue {
  hasError: boolean;
  reportError: () => void;
}

const LoadErrorContext = createContext<LoadErrorContextValue>({
  hasError: false,
  reportError: () => {},
});

export function LoadErrorProvider({ children }: { children: ReactNode }) {
  const [hasError, setHasError] = useState(false);
  const reportError = useCallback(() => setHasError(true), []);

  return (
    <LoadErrorContext.Provider value={{ hasError, reportError }}>
      {children}
    </LoadErrorContext.Provider>
  );
}

export function useLoadError(): LoadErrorContextValue {
  return useContext(LoadErrorContext);
}
