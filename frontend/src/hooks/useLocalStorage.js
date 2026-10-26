import { useState, useEffect, useCallback } from 'react';
import { getStoredData, saveStoredData } from '../utils/storage';

/**
 * useLocalStorage Hook
 * Synchronizes React state with browser localStorage.
 * Handles initial read, lazy fallback, safe saving, and storage events.
 *
 * @param {string} key - The localStorage key
 * @param {any} initialValue - Fallback value if key is missing
 * @returns {[any, Function, Function]} - [storedValue, setValue, reloadFromStorage]
 */
export function useLocalStorage(key, initialValue) {
  // Initialize state with stored data or fallback
  const [storedValue, setStoredValue] = useState(() => {
    return getStoredData(key, initialValue);
  });

  // Setter function that updates state and localStorage
  const setValue = useCallback(
    (value) => {
      try {
        setStoredValue((prev) => {
          const valueToStore = typeof value === 'function' ? value(prev) : value;
          saveStoredData(key, valueToStore);
          return valueToStore;
        });
      } catch (error) {
        console.error(`Error in useLocalStorage for key "${key}":`, error);
      }
    },
    [key]
  );

  // Sync state if storage changes in another tab or reload
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch {
          // ignore parsing error
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue];
}

export default useLocalStorage;
