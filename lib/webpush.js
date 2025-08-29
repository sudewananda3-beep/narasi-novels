import webpush from 'web-push'

// Configure web-push
webpush.setVapidDetails(
  process.env.VAPID_SUBJECT,
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
)

export async function sendNotification(subscription, payload) {
  try {
    await webpush.sendNotification(subscription, JSON.stringify(payload))
    return { success: true }
  } catch (error) {
    console.error('Error sending notification:', error)
    return { success: false, error: error.message }
  }
}

export async function sendBulkNotifications(subscriptions, payload) {
  const results = await Promise.allSettled(
    subscriptions.map(subscription => 
      sendNotification(subscription, payload)
    )
  )

  const successful = results.filter(result => 
    result.status === 'fulfilled' && result.value.success
  ).length

  return {
    total: subscriptions.length,
    successful,
    failed: subscriptions.length - successful
  }
}

export function generateVapidKeys() {
  return webpush.generateVAPIDKeys()
}

export const notificationTemplates = {
  newChapter: (novelTitle, chapterTitle) => ({
    title: 'Chapter Baru Tersedia! 📚',
    body: `"${chapterTitle}" dari ${novelTitle} sudah terbit!`,
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    tag: 'new-chapter',
    requireInteraction: false,
    actions: [
      {
        action: 'read',
        title: 'Baca Sekarang',
        icon: '/icons/read-icon.png'
      },
      {
        action: 'later',
        title: 'Baca Nanti',
        icon: '/icons/bookmark-icon.png'
      }
    ]
  }),

  newNovel: (novelTitle, authorName) => ({
    title: 'Novel Baru! 🎉',
    body: `${authorName} telah menerbitkan "${novelTitle}"`,
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    tag: 'new-novel',
    requireInteraction: false,
    actions: [
      {
        action: 'explore',
        title: 'Jelajahi',
        icon: '/icons/explore-icon.png'
      }
    ]
  }),

  reminder: (message) => ({
    title: 'Pengingat Membaca 📖',
    body: message,
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    tag: 'reminder',
    requireInteraction: false
  })
}