import '@testing-library/jest-dom/vitest';

// Newer Node versions have their own localStorage, which hides the one of jsdom
if (!window.localStorage) {
  const items = new Map();
  Object.defineProperty(window, 'localStorage', {
    value: {
      getItem: (key) => items.get(key) ?? null,
      setItem: (key, value) => items.set(key, String(value)),
      removeItem: (key) => items.delete(key),
      clear: () => items.clear(),
    },
  });
}
