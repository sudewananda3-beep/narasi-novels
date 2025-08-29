import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { getNotificationSubscriptions } from '@/lib/supabase'
import { sendNotification, notificationTemplates } from '@/lib/webpush'

export async function POST(request) {
  try {
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get user's subscriptions
    const subscriptions = await getNotificationSubscriptions(userId)

    if (!subscriptions || subscriptions.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No active subscriptions found' },
        { status: 404 }
      )
    }

    // Send test notification to all user's subscriptions
    const testPayload = {
      title: 'Test Notifikasi! 🎉',
      body: 'Notifikasi push berhasil dikonfigurasi dan berfungsi dengan baik!',
      icon: '/icons/icon-192x192.png',
      badge: '/icons/badge-72x72.png',
      tag: 'test-notification',
      requireInteraction: false,
      data: {
        url: '/',
        type: 'test'
      }
    }

    const results = await Promise.allSettled(
      subscriptions.map(sub => 
        sendNotification({
          endpoint: sub.endpoint,
          keys: sub.keys
        }, testPayload)
      )
    )

    const successful = results.filter(result => 
      result.status === 'fulfilled' && result.value.success
    ).length

    return NextResponse.json({
      success: true,
      message: `Test notification sent to ${successful}/${subscriptions.length} subscriptions`,
      stats: {
        total: subscriptions.length,
        successful,
        failed: subscriptions.length - successful
      }
    })
  } catch (error) {
    console.error('Error sending test notification:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send test notification' },
      { status: 500 }
    )
  }
}