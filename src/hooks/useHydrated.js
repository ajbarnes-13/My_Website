import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * `false` during pre-rendering and hydration, `true` once running in the browser.
 * Lets components render browser-only UI without a hydration mismatch.
 */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
