'use server'

import { createServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { CONTENT_OS_SEED } from '@/lib/content-os-seed'

export async function seedContentOSIdeas() {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { count } = await supabase
    .from('content_ideas')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  if (count === 0) {
    const rows = CONTENT_OS_SEED.map((idea) => ({
      user_id: user.id,
      title: idea.title,
      pillar: idea.pillar,
      category: idea.category,
      format: idea.format,
      hook: idea.hook,
      platform: idea.platform,
      intent: idea.intent,
      income_route: idea.income_route,
      audience: idea.audience,
      status: 'Idea',
    }))
    const { error } = await supabase.from('content_ideas').insert(rows)
    if (error) throw error
    revalidatePath('/content-os')
  }
}

export async function getContentOSIdeas() {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []
  const { data } = await supabase
    .from('content_ideas')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true })
  return data || []
}

export async function updateIdeaStatus(id: string, status: string) {
  const supabase = createServerClient()
  const updateData: any = { status }
  if (status === 'Published') {
    updateData.publish_date = new Date().toISOString().split('T')[0]
  }
  const { error } = await supabase.from('content_ideas').update(updateData).eq('id', id)
  if (error) throw error
  revalidatePath('/content-os')
}

export async function getWeekPlan(weekStart: string) {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data } = await supabase
    .from('weekly_plans')
    .select('*')
    .eq('user_id', user.id)
    .eq('week_start', weekStart)
    .maybeSingle()
  return data
}

export async function saveWeekPlan(weekStart: string, plannedPosts: any) {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data: existing } = await supabase
    .from('weekly_plans')
    .select('id')
    .eq('user_id', user.id)
    .eq('week_start', weekStart)
    .maybeSingle()

  if (existing) {
    await supabase
      .from('weekly_plans')
      .update({ planned_posts: plannedPosts })
      .eq('id', existing.id)
  } else {
    await supabase
      .from('weekly_plans')
      .insert({ user_id: user.id, week_start: weekStart, planned_posts: plannedPosts })
  }
  revalidatePath('/content-os')
}

export async function getContentAnalytics() {
  const supabase = createServerClient()
  const { data } = await supabase
    .from('analytics')
    .select('*')
  return data || []
}

export async function updateAnalyticsRecord(ideaId: string, field: string, value: number) {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data: existing } = await supabase
    .from('analytics')
    .select('id')
    .eq('content_idea_id', ideaId)
    .maybeSingle()

  if (existing) {
    await supabase.from('analytics').update({ [field]: value }).eq('id', existing.id)
  } else {
    await supabase.from('analytics').insert({
      user_id: user.id,
      content_idea_id: ideaId,
      [field]: value,
    })
  }
  revalidatePath('/content-os')
}

export async function saveScript(ideaId: string, outputType: string, text: string) {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data: existing } = await supabase
    .from('generated_outputs')
    .select('id')
    .eq('content_idea_id', ideaId)
    .eq('output_type', outputType)
    .maybeSingle()

  if (existing) {
    await supabase.from('generated_outputs').update({ generated_text: text }).eq('id', existing.id)
  } else {
    await supabase.from('generated_outputs').insert({
      user_id: user.id,
      content_idea_id: ideaId,
      output_type: outputType,
      generated_text: text,
      provider: 'local',
      platform: 'LinkedIn',
      tone: 'Senior International Designer'
    })
  }
}

export async function getScript(ideaId: string, outputType: string) {
  const supabase = createServerClient()
  const { data } = await supabase
    .from('generated_outputs')
    .select('generated_text')
    .eq('content_idea_id', ideaId)
    .eq('output_type', outputType)
    .maybeSingle()
  return data?.generated_text || null
}