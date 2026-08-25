import { registerSW } from 'virtual:pwa-register';

export function registerServiceWorker() {
  const isLocalPreview = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);

  if ('serviceWorker' in navigator && !isLocalPreview) {
    registerSW({
      immediate: true,
      onRegisteredSW: (swUrl, registration) => {
        console.log('Service worker registered:', swUrl);
        if (registration) {
          console.log('Service worker registration:', registration);
        }
      },
      onRegisterError: (error) => {
        console.error('Service worker registration error:', error);
      },
    });
  }
}
