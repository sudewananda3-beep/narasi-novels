// Service Worker for Push Notifications
const CACHE_NAME = 'narasi-novels-v1'
const CACHE_URLS = [
  '/',
  '/novels',
  '/dashboard',
  '/offline.html',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
]

// Install event - cache resources
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...')
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching files')
        return cache.addAll(CACHE_URLS)
      })
      .then(() => {
        console.log('Service Worker: Installed')
        return self.skipWaiting()
      })
  )
})

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...')
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Deleting old cache:', cacheName)
            return caches.delete(cacheName)
          }
        })
      )
    }).then(() => {
      console.log('Service Worker: Activated')
      return self.clients.claim()
    })
  )
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request)
          .then((fetchResponse) => {
            // Don't cache non-successful responses
            if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== 'basic') {
              return fetchResponse
            }

            // Clone the response
            const responseToCache = fetchResponse.clone()

            // Add to cache
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache)
              })

            return fetchResponse
          })
          .catch(() => {
            // Return offline page for navigation requests
            if (event.request.destination === 'document') {
              return caches.match('/offline.html')
            }
          })
      })
  )
})

// Push event - handle incoming push notifications
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push received')
  
  let notificationData = {}
  
  if (event.data) {
    try {
      notificationData = event.data.json()
    } catch (e) {
      notificationData = {
        title: 'Narasi Novels',
        body: event.data.text() || 'You have a new notification!',
        icon: '/icons/icon-192x192.png',
        badge: '/icons/badge-72x72.png'
      }
    }
  }

  const options = {
    body: notificationData.body || 'You have a new notification!',
    icon: notificationData.icon || '/icons/icon-192x192.png',
    badge: notificationData.badge || '/icons/badge-72x72.png',
    tag: notificationData.tag || 'general',
    requireInteraction: notificationData.requireInteraction || false,
    data: notificationData.data || { url: '/' },
    actions: notificationData.actions || [],
    vibrate: [200, 100, 200],
    timestamp: Date.now()
  }

  event.waitUntil(
    self.registration.showNotification(
      notificationData.title || 'Narasi Novels',
      options
    )
  )
})

// Notification click event
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification clicked')
  
  const notification = event.notification
  const data = notification.data || {}
  const url = data.url || '/'
  
  notification.close()

  // Handle action clicks
  if (event.action) {
    console.log('Service Worker: Action clicked:', event.action)
    
    switch (event.action) {
      case 'read':
        // Open the novel/chapter directly
        event.waitUntil(
          clients.openWindow(url)
        )
        break
      case 'later':
        // Add to reading list (could be implemented later)
        console.log('Added to reading list')
        break
      case 'explore':
        // Open novels page
        event.waitUntil(
          clients.openWindow('/novels')
        )
        break
      default:
        event.waitUntil(
          clients.openWindow(url)
        )
    }
  } else {
    // Default click behavior
    event.waitUntil(
      clients.matchAll({
        type: 'window',
        includeUncontrolled: true
      }).then((clientList) => {
        // Check if there's already a window/tab open with the target URL
        for (const client of clientList) {
          if (client.url === url && 'focus' in client) {
            return client.focus()
          }
        }
        
        // If no existing window/tab, open a new one
        if (clients.openWindow) {
          return clients.openWindow(url)
        }
      })
    )
  }
})

// Notification close event
self.addEventListener('notificationclose', (event) => {
  console.log('Service Worker: Notification closed')
  
  // Track notification close events (optional)
  // Could be used for analytics
})

// Background sync (for offline actions)
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync triggered')
  
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Handle background sync tasks
      console.log('Performing background sync...')
    )
  }
})

// Handle messages from the main thread
self.addEventListener('message', (event) => {
  console.log('Service Worker: Message received:', event.data)
  
  if (event.data && event.data.type) {
    switch (event.data.type) {
      case 'SKIP_WAITING':
        self.skipWaiting()
        break
      case 'GET_VERSION':
        event.ports[0].postMessage({ version: CACHE_NAME })
        break
      default:
        console.log('Unknown message type:', event.data.type)
    }
  }
})