'use client';

import { useEffect } from 'react';

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      const registerSW = async () => {
        // 1. Securely register the main clean PWA Service Worker on the root scope
        try {
          const mainRegistration = await navigator.serviceWorker.register('/sw.js');
          console.log('Main PWA ServiceWorker registered with scope:', mainRegistration.scope);
        } catch (error) {
          console.error('Main ServiceWorker registration failed:', error);
        }

      };

      if (document.readyState === 'complete') {
        registerSW();
      } else {
        const handleLoad = () => {
          registerSW();
        };
        window.addEventListener('load', handleLoad);
        return () => window.removeEventListener('load', handleLoad);
      }
    }
  }, []);

  return null;
}
