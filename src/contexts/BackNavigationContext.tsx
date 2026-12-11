import React, { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';

interface BackHandlerEntry {
  id: string;
  onBack: () => void;
}

interface BackNavigationContextValue {
  handlerCount: number;
  registerHandler: (id: string, onBack: () => void) => void;
  unregisterHandler: (id: string) => void;
  invokeTopHandler: () => boolean;
}

const BackNavigationContext = createContext<BackNavigationContextValue | null>(null);

export const BackNavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const handlersRef = useRef<BackHandlerEntry[]>([]);
  const [handlerCount, setHandlerCount] = useState(0);

  const registerHandler = useCallback((id: string, onBack: () => void) => {
    const existingIdx = handlersRef.current.findIndex((item) => item.id === id);
    if (existingIdx !== -1) {
      handlersRef.current[existingIdx] = { id, onBack };
      return;
    }
    handlersRef.current = [...handlersRef.current, { id, onBack }];
    setHandlerCount(handlersRef.current.length);
  }, []);

  const unregisterHandler = useCallback((id: string) => {
    const next = handlersRef.current.filter((item) => item.id !== id);
    if (next.length !== handlersRef.current.length) {
      handlersRef.current = next;
      setHandlerCount(next.length);
    }
  }, []);

  const invokeTopHandler = useCallback((): boolean => {
    const current = handlersRef.current;
    if (current.length === 0) return false;
    const top = current[current.length - 1];
    try {
      top.onBack();
    } catch {
      // Ignore handler callback errors
    }
    return true;
  }, []);

  return (
    <BackNavigationContext.Provider
      value={{
        handlerCount,
        registerHandler,
        unregisterHandler,
        invokeTopHandler,
      }}
    >
      {children}
    </BackNavigationContext.Provider>
  );
};

export function useBackNavigation(): BackNavigationContextValue {
  const ctx = useContext(BackNavigationContext);
  if (!ctx) {
    throw new Error('useBackNavigation must be used inside BackNavigationProvider');
  }
  return ctx;
}

/**
 * Registers a hardware/browser Back button interceptor while `active` is true.
 * Multiple nested drawers/options unwind in Last-In-First-Out (LIFO) order.
 */
export function useRegisterBackHandler(active: boolean, onBack: () => void): void {
  const id = useId();
  const { registerHandler, unregisterHandler } = useBackNavigation();
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  useEffect(() => {
    if (!active) {
      unregisterHandler(id);
      return;
    }
    registerHandler(id, () => onBackRef.current());
    return () => {
      unregisterHandler(id);
    };
  }, [active, id, registerHandler, unregisterHandler]);
}
