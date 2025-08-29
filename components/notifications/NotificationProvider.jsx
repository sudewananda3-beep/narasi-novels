'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { toast } from 'react-hot-toast'

const NotificationContext = createContext()

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider')
  }
  return context
}

export function NotificationProvider({ children }) {
  const { user, isSignedIn } = useUser()
  const [isSupported, setIsSupported] = useState(false)
  const [permission, setPermission] = useState('default')
  const [subscription, setSubscription] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Check if browser supports notifications and service workers
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window) {
      setIsSupported(true)
      setPermission(Notification.permission)
    }
  }, [])

  useEffect(() => {
    if (isSupported && isSignedIn) {
      registerServiceWorker()
      checkExistingSubscription()
    }
  }, [isSupported, isSignedIn])

  const registerServiceWorker = async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js')
      console.log('Service Worker registered:', registration)
    } catch (error) {
      console.error('Service Worker registration failed:', error)
    }
  }

  const checkExistingSubscription = async () => {
    try {
      const registration = await navigator.serviceWorker.ready
      const existingSubscription = await registration.pushManager.getSubscription()
      
      if (existingSubscription) {
        setSubscription(existingSubscription)
        // Sync with server
        await syncSubscriptionWithServer(existingSubscription)
      }
    } catch (error) {
      console.error('Error checking existing subscription:', error)
    }
  }

  const requestPermission = async () => {
    if (!isSupported) {
      toast.error('Notifikasi tidak didukung di browser ini')
      return false
    }

    try {
      const result = await Notification.requestPermission()
      setPermission(result)
      
      if (result === 'granted') {
        toast.success('Izin notifikasi diberikan!')
        return true
      } else if (result === 'denied') {
        toast.error('Izin notifikasi ditolak')
        return false
      }
    } catch (error) {
      console.error('Error requesting permission:', error)
      toast.error('Gagal meminta izin notifikasi')
      return false
    }
  }

  const subscribe = async () => {
    if (!isSupported || !isSignedIn) {
      toast.error('Tidak dapat berlangganan notifikasi')
      return false
    }

    setIsLoading(true)

    try {
      // Request permission if not granted
      if (permission !== 'granted') {
        const granted = await requestPermission()
        if (!granted) {
          setIsLoading(false)
          return false
        }
      }

      // Get VAPID public key from server
      const vapidResponse = await fetch('/api/notifications/vapid-key')
      const { publicKey } = await vapidResponse.json()

      // Subscribe to push notifications
      const registration = await navigator.serviceWorker.ready
      const newSubscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey)
      })

      // Save subscription to server
      const success = await syncSubscriptionWithServer(newSubscription)
      
      if (success) {
        setSubscription(newSubscription)
        toast.success('Berhasil berlangganan notifikasi!')
        return true
      } else {
        toast.error('Gagal menyimpan langganan notifikasi')
        return false
      }
    } catch (error) {
      console.error('Error subscribing to notifications:', error)
      toast.error('Gagal berlangganan notifikasi')
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const unsubscribe = async () => {
    if (!subscription) return true

    setIsLoading(true)

    try {
      // Unsubscribe from push manager
      await subscription.unsubscribe()

      // Remove from server
      await fetch('/api/notifications/unsubscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          endpoint: subscription.endpoint
        })
      })

      setSubscription(null)
      toast.success('Berhasil berhenti berlangganan notifikasi')
      return true
    } catch (error) {
      console.error('Error unsubscribing:', error)
      toast.error('Gagal berhenti berlangganan')
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const syncSubscriptionWithServer = async (sub) => {
    try {
      const response = await fetch('/api/notifications/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subscription: sub
        })
      })

      return response.ok
    } catch (error) {
      console.error('Error syncing subscription:', error)
      return false
    }
  }

  const sendTestNotification = async () => {
    if (!subscription) {
      toast.error('Belum berlangganan notifikasi')
      return
    }

    try {
      const response = await fetch('/api/notifications/test', {
        method: 'POST'
      })

      if (response.ok) {
        toast.success('Notifikasi test dikirim!')
      } else {
        toast.error('Gagal mengirim notifikasi test')
      }
    } catch (error) {
      console.error('Error sending test notification:', error)
      toast.error('Gagal mengirim notifikasi test')
    }
  }

  const value = {
    isSupported,
    permission,
    subscription,
    isSubscribed: !!subscription,
    isLoading,
    subscribe,
    unsubscribe,
    requestPermission,
    sendTestNotification
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}

// Helper function to convert VAPID key
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}