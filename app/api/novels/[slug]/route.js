import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { getNovelBySlug, supabaseAdmin } from '@/lib/supabase'

export async function GET(request, { params }) {
  try {
    const { slug } = params
    const novel = await getNovelBySlug(slug)

    if (!novel) {
      return NextResponse.json(
        { success: false, error: 'Novel not found' },
        { status: 404 }
      )
    }

    // Increment view count
    await supabaseAdmin
      .from('novels')
      .update({ 
        view_count: (novel.view_count || 0) + 1,
        updated_at: new Date().toISOString()
      })
      .eq('id', novel.id)

    return NextResponse.json({
      success: true,
      data: novel
    })
  } catch (error) {
    console.error('Error fetching novel:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch novel' },
      { status: 500 }
    )
  }
}

export async function PUT(request, { params }) {
  try {
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { slug } = params
    const body = await request.json()
    const { title, description, category, cover_image, tags, published } = body

    // Check if user owns the novel
    const { data: novel, error: fetchError } = await supabaseAdmin
      .from('novels')
      .select('id, author_id')
      .eq('slug', slug)
      .single()

    if (fetchError || !novel) {
      return NextResponse.json(
        { success: false, error: 'Novel not found' },
        { status: 404 }
      )
    }

    if (novel.author_id !== userId) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      )
    }

    // Update novel
    const updates = {
      updated_at: new Date().toISOString()
    }

    if (title !== undefined) {
      updates.title = title
      updates.slug = title
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
    }
    if (description !== undefined) updates.description = description
    if (category !== undefined) updates.category = category
    if (cover_image !== undefined) updates.cover_image = cover_image
    if (tags !== undefined) updates.tags = tags
    if (published !== undefined) updates.published = published

    const { data, error } = await supabaseAdmin
      .from('novels')
      .update(updates)
      .eq('id', novel.id)
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to update novel' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data,
      message: 'Novel updated successfully'
    })
  } catch (error) {
    console.error('Error updating novel:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(request, { params }) {
  try {
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { slug } = params

    // Check if user owns the novel
    const { data: novel, error: fetchError } = await supabaseAdmin
      .from('novels')
      .select('id, author_id')
      .eq('slug', slug)
      .single()

    if (fetchError || !novel) {
      return NextResponse.json(
        { success: false, error: 'Novel not found' },
        { status: 404 }
      )
    }

    if (novel.author_id !== userId) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      )
    }

    // Delete novel (this will cascade delete chapters if configured)
    const { error } = await supabaseAdmin
      .from('novels')
      .delete()
      .eq('id', novel.id)

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to delete novel' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Novel deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting novel:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}