// Used by the demo API functions to act like a server
export const delay = (ms, value) =>
  new Promise((resolve) => setTimeout(resolve, ms, value));
