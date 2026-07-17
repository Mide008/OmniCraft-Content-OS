import { createServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { seedContentOSIdeas, getContentOSIdeas } from '@/app/actions/content-os'
import ContentOS from '@/components/ContentOS'

export default async function ContentOSPage() {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login') // adjust to your login route
  }

  await seedContentOSIdeas()
  const ideas = await getContentOSIdeas()

  return <ContentOS initialIdeas={ideas} />
}