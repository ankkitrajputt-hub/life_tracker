const CACHE_NAME = 'life-tracker-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/types.ts',
  '/utils/helpers.ts',
  '/hooks/useLocalStorage.ts',
  '/components/Button.tsx',
  '/components/Blob.tsx',
  '/components/EntryForm.tsx',
  '/components/Timeline.tsx',
  '/components/WeeklyChart.tsx',
  '/components/CalendarView.tsx',
  '/components/Settings.tsx',
  '/manifest.json',
  '/icon.svg'
];

// Install event: Cache core assets
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Activate event: Clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event: Network first for HTML (to get updates), Cache first for others, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip cross-origin requests unless they are our CDN libs
  if (!event.request.url.startsWith(self.location.origin) && 
      !event.request.url.includes('esm.sh') && 
      !event.request.url.includes('googleapis') && 
      !event.request.url.includes('gstatic') && 
      !event.request.url.includes('tailwindcss')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Return cached response if found
      if (cachedResponse) {
        return cachedResponse;
      }

      // Otherwise fetch from network
      return fetch(event.request).then((networkResponse) => {
        // Check if we received a valid response
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic' && networkResponse.type !== 'cors') {
          return networkResponse;
        }

        // Clone the response because it's a stream and can only be consumed once
        const responseToCache = networkResponse.clone();

        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      }).catch(() => {
        // Optional: Return a fallback page here if network fails and no cache
      });
    })
  );
});