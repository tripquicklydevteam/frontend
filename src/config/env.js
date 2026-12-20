const required = ['VITE_API_BASE_URL'];

for (const key of required) {
  if (!import.meta.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const env = Object.freeze({
  appEnv: import.meta.env.VITE_APP_ENV || 'development',
  appName: import.meta.env.VITE_APP_NAME || 'Trip Quickly',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
  apiVersion: import.meta.env.VITE_API_VERSION || 'v1',
  mediaBaseUrl: import.meta.env.VITE_MEDIA_BASE_URL || '',
});
