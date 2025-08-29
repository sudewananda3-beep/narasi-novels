import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { getNotificationSubscriptions, supabaseAdmin } from '@/lib/supabase'
import { sendBulkNotifications, notificationTemplates } from '@/lib/webpush'

export async function POST(request) {
  try {
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { type, payload, targetUsers } = await request.json()

    if (!type || !payload) {
      return NextResponse.json(
        { success: false, error: 'Type and payload are required' },
        { status: 400 }
      )
    }

    // Get target subscriptions
    let subscriptions = []
    
    if (targetUsers && targetUsers.length > 0) {
      // Send to specific users
      for (const targetUserId of targetUsers) {
        const userSubs = await getNotificationSubscriptions(targetUserId)
        subscriptions.push(...userSubs)
      }
    } else {
      // Send to all subscribed users (admin only)
      const { data: userProfile } = await supabaseAdmin
        .from('profiles')
        .select('role')
        .eq('id', userId)
        .single()

      if (!userProfile || userProfile.role !== 'admin') {
        return NextResponse.json(
          { success: false, error: 'Admin access required for broadcast' },
          { status: 403 }
        )
      }

      subscriptions = await getNotificationSubscriptions()
    }

    if (subscriptions.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No active subscriptions found' },
        { status: 404 }
      )
    }

    // Create notification payload based on type
    let notificationPayload
    switch (type) {
      case 'new_chapter':
        notificationPayload = notificationTemplates.newChapter(
          payload.novelTitle,
          payload.chapterTitle
        )
        break
      case 'new_novel':
        notificationPayload = notificationTemplates.newNovel(
          payload.novelTitle,
          payload.authorName
        )
        break
      case 'reminder':
        notificationPayload = notificationTemplates.reminder(payload.message)
        break
      case 'custom':
        notificationPayload = payload
        break
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid notification type' },
          { status: 400 }
        )
    }

    // Add data for click handling
    notificationPayload.data = {
      ...notificationPayload.data,
      url: payload.url || '/',
      type: type
    }

    // Send notifications
    const result = await sendBulkNotifications(
      subscriptions.map(sub => ({
        endpoint: sub.endpoint,
        keys: sub.keys
      })),
      notificationPayload
    )

    // Log notification activity
    await supabaseAdmin
      .from('notification_logs')
      .insert([
        {
          sender_id: userId,
          type: type,
          payload: notificationPayload,
          target_count: subscriptions.length,
          successful_count: result.successful,
          failed_count: result.failed,
          created_at: new Date().toISOString()
        }
      ])

    return NextResponse.json({
      success: true,
      message: `Notification sent successfully`,
      stats: result
    })
  } catch (error) {
    console.error('Error sending notification:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send notification' },
      { status: 500 }
    )
  }
}