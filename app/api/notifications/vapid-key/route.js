import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const publicKey = process.env.VAPID_PUBLIC_KEY

    if (!publicKey) {
      return NextResponse.json(
        { success: false, error: 'VAPID public key not configured' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      publicKey
    })
  } catch (error) {
    console.error('Error getting VAPID key:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}