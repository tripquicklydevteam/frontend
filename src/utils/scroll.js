// Smooth scroll to an element, below the fixed header
export function scrollToElement(element) {
  if (!element) return;
  const header = document.querySelector('.site-header')?.offsetHeight ?? 0;
  const top = element.getBoundingClientRect().top + window.scrollY - header - 20;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
