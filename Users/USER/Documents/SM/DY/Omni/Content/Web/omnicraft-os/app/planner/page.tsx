'use client'
import { useMemo, useState } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/store'
import { pillarColor } from '@/components/shared/pillar-badge'
import { getMonday, formatDate } from '@/lib/utils'
import { CalendarDays, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const RHYTHM = [
  { day: 'Monday', pillar: 'Authority', note: 'Build credibility with a sharp insight.' },
  { day: 'Tuesday', pillar: 'Perspective', note: 'Take a position. Opinions get engagement.' },
  { day: 'Wednesday', pillar: 'Behind-the-Build', note: 'Show your actual process.' },
  { day: 'Thursday', pillar: 'Proof', note: 'Demonstrate evidence — a result, a project.' },
  { day: 'Friday', pillar: 'Authority', note: 'Offer/Income — attach a soft or direct CTA.' },
  { day: 'Saturday', pillar: 'Behind-the-Build', note: 'Repurpose your strongest post this week.' },
  { day: 'Sunday', pillar: 'Perspective', note: 'Review what worked. Plan next week.' },
]

export default function PlannerPage() {
  const ideas = useStore((s) => s.ideas)
  const router = useRouter()
  const [weekOffset, setWeekOffset] = useState(0)

  const monday = useMemo(() => {
    const d = getMonday(new Date())
    d.setDate(d.getDate() + weekOffset * 7)
    return d
  }, [weekOffset])

  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(monday.getDate() + i); return d }),
    [monday]
  )

  const scheduled = ideas.filter((i) => i.publish_date)
  const unscheduled = [...ideas].filter((i) => !i.publish_date && i.status !== 'Published').sort((a, b) => b.priority_score - a.priority_score)

  return (
    <AppShell title="Weekly Planner">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><CalendarDays className="w-5 h-5 text-gold-500" /> Weekly Planner</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Week of {formatDate(monday)}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setWeekOffset((w) => w - 1)}>← Prev</Button>
          <Button variant="outline" size="sm" onClick={() => setWeekOffset(0)}>This Week</Button>
          <Button variant="outline" size="sm" onClick={() => setWeekOffset((w) => w + 1)}>Next →</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-6">
        {days.map((d, i) => {
          const ds = d.toISOString().slice(0, 10)
          const dayIdeas = scheduled.filter((idea) => idea.publish_date === ds)
          const isToday = d.toDateString() === new Date().toDateString()
          const rhythm = RHYTHM[i]
          return (
            <Card key={ds} className={isToday ? 'border-gold-500/40' : ''}>
              <div className="p-2.5 border-b border-border bg-secondary/40 text-center">
                <div className={`text-[9px] uppercase tracking-wide font-bold ${isToday ? 'text-gold-500' : 'text-muted-foreground'}`}>
                  {d.toLocaleDateString('en-GB', { weekday: 'short' })}
                </div>
                <div className={`text-base font-extrabold font-mono ${isToday ? 'text-gold-500' : 'text-foreground'}`}>{d.getDate()}</div>
              </div>
              <div className="p-2 min-h-[90px] flex flex-col gap-1.5">
                <div className="text-[9px] font-bold uppercase tracking-wide" style={{ color: pillarColor(rhythm.pillar as any) }}>{rhythm.pillar}</div>
                {dayIdeas.map((idea) => (
                  <button
                    key={idea.id}
                    onClick={() => router.push(`/scripts?idea=${idea.id}`)}
                    className="text-left text-[10px] font-semibold p-1.5 rounded-md leading-tight"
                    style={{ background: `${pillarColor(idea.pillar)}1f`, color: pillarColor(idea.pillar) }}
                  >
                    {idea.title.slice(0, 36)}…
                  </button>
                ))}
                {dayIdeas.length === 0 && <div className="text-[10px] text-muted-foreground italic mt-auto">{rhythm.note}</div>}
              </div>
            </Card>
          )
        })}
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Unscheduled — High Priority</div>
          <Button size="sm" variant="outline" onClick={() => { router.push('/what-to-post'); toast.info('Generate new ideas to fill the week.') }}>
            <Sparkles className="w-3.5 h-3.5" /> Generate Ideas
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {unscheduled.slice(0, 9).map((idea) => (
            <div key={idea.id} className="p-3 rounded-xl bg-secondary/50 border border-border">
              <div className="text-xs font-semibold text-foreground mb-1.5 line-clamp-2">{idea.title}</div>
              <Badge variant="outline">{idea.format}</Badge>
              <Button size="xs" variant="primary" className="w-full mt-2" onClick={() => router.push(`/scripts?idea=${idea.id}`)}>Schedule</Button>
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  )
}
