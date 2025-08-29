import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { getNovels, supabaseAdmin } from '@/lib/supabase'

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const limit = searchParams.get('limit')
    const page = searchParams.get('page') || 1

    const filters = {}
    if (category) filters.category = category
    if (search) filters.search = search
    if (limit) filters.limit = parseInt(limit)

    const novels = await getNovels(filters)

    return NextResponse.json({
      success: true,
      data: novels,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit) || 20,
        total: novels.length
      }
    })
  } catch (error) {
    console.error('Error fetching novels:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch novels' },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { title, description, category, cover_image, tags } = body

    if (!title || !description) {
      return NextResponse.json(
        { success: false, error: 'Title and description are required' },
        { status: 400 }
      )
    }

    // Create slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '')

    const { data, error } = await supabaseAdmin
      .from('novels')
      .insert([
        {
          title,
          slug,
          description,
          category,
          cover_image,
          tags: tags || [],
          author_id: userId,
          published: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ])
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to create novel' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data,
      message: 'Novel created successfully'
    })
  } catch (error) {
    console.error('Error creating novel:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}