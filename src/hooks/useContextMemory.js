import { useEffect, useState } from 'react';
import { contextMemory } from '../utils/persistence';

/**
 * "Context Memory UI" — a tiny key-value hook backed by localStorage.
 *
 * Usage:
 *   const [lang, setLang] = useContextMemory('lang', 'ar');
 *
 * The value persists across reloads. Falls back to the provided
 * default when storage is unavailable.
 */
export function useContextMemory(key, initialValue) {
  const [value, setValue] = useState(() => contextMemory.get(key, initialValue));

  useEffect(() => {
    contextMemory.set(key, value);
  }, [key, value]);

  return [value, setValue];
}
