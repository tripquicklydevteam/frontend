import { useEffect, useLayoutEffect } from 'react';

const DEFAULT_DESCRIPTION = 'Discover trips, destinations and stays with Trip Quickly.';

// Every page calls this first. `bodyClass` switches on that page's CSS (src/styles/pages).
export function usePage({ bodyClass, title, description = DEFAULT_DESCRIPTION }) {
  useLayoutEffect(() => {
    const classes = bodyClass.split(' ');
    document.body.classList.add(...classes);
    return () => document.body.classList.remove(...classes);
  }, [bodyClass]);

  useEffect(() => {
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description);
  }, [title, description]);
}
