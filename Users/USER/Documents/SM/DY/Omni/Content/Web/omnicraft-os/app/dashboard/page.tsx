'use client'
import Link from 'next/link'
import { AppShell } from '@/components/layout/app-shell'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'
import { pillarColor, statusColor } from '@/components/shared/pillar-badge'
import { PILLARS } from '@/lib/seed-data'
import { Sparkles, RefreshCw, TrendingUp, ArrowRight } from 'lucide-react'
import { useMemo } from 'react'

export default function DashboardPage() {
  const ideas = useStore((s) => s.ideas)
  const analytics = useStore((s) => s.analytics)

  const stats = useMemo(() => {
    const totalIdeas = ideas.length
    const plannedThisWeek = ideas.filter((i) => i.status === 'Scheduled').length
    const generated = ideas.filter((i) => i.status !== 'Idea').length
    const published = ideas.filter((i) => ['Published', 'Repurposed', 'Analyzed'].includes(i.status)).length
    const totalLeads = analytics.reduce((a, x) => a + x.leads + x.inquiries, 0)
    const totalRevenue = analytics.reduce((a, x) => a + x.revenue_generated, 0)

    const routeCounts: Record<string, number> = {}
    ideas.forEach((i) => { routeCounts[i.income_route] = (routeCounts[i.income_route] || 0) + 1 })
    const bestRoute = Object.entries(routeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Portfolio Authority'

    const platCounts: Record<string, number> = {}
    ideas.forEach((i) => { platCounts[i.platform] = (platCounts[i.platform] || 0) + 1 })
    const bestPlatform = Object.entries(platCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'LinkedIn'

    const needingAction = ideas.filter((i) => i.status === 'Idea' || i.status === 'Briefed').length

    return { totalIdeas, plannedThisWeek, generated, published, totalLeads, totalRevenue, bestRoute, bestPlatform, needingAction }
  }, [ideas, analytics])

  const pillarBalance = useMemo(() => {
    return PILLARS.map((p) => ({ pillar: p, count: ideas.filter((i) => i.pillar === p).length }))
  }, [ideas])

  const priorityQueue = useMemo(
    () => [...ideas].filter((i) => i.status === 'Idea').sort((a, b) => b.priority_score - a.priority_score).slice(0, 6),
    [ideas]
  )

  return (
    <AppShell title="Dashboard">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Your income content engine — at a glance.</p>
      </div>

      <Card className="relative overflow-hidden p-5 mb-6 bg-gradient-to-br from-gold-500/12 via-gold-300/4 to-card border-gold-500/20">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold-500/10 blur-2xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-center gap-4">
          <div>
            <div className="text-lg font-bold text-foreground">What should you post today?</div>
            <p className="text-xs text-muted-foreground mt-1">Generate a full content plan based on income goals, trends, and what moves you closer to money.</p>
          </div>
          <div className="flex gap-2 sm:ml-auto flex-shrink-0">
            <Link href="/what-to-post"><Button variant="primary"><Sparkles className="w-4 h-4" /> What Should I Post?</Button></Link>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {[
          { label: 'Total Ideas', value: stats.totalIdeas, color: '#c9983a' },
          { label: 'Planned This Week', value: stats.plannedThisWeek, color: '#0d9488' },
          { label: 'Content Generated', value: stats.generated, color: '#2979ff' },
          { label: 'Published', value: stats.published, color: '#22c55e' },
          { label: 'Leads / Inquiries', value: stats.totalLeads, color: '#a855f7' },
          { label: 'Revenue Tracked', value: `£${stats.totalRevenue.toLocaleString()}`, color: '#f97316' },
        ].map((s) => (
          <Card key={s.label} className="p-3.5">
            <div className="text-2xl font-extrabold font-mono tracking-tight" style={{ color: s.color }}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wide font-bold mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Pillar Balance</div>
          {pillarBalance.map(({ pillar, count }) => {
            const pct = stats.totalIdeas ? Math.round((count / stats.totalIdeas) * 100) : 0
            return (
              <div key={pillar} className="flex items-center gap-2 mb-2">
                <div className="w-24 text-[11px] truncate" style={{ color: pillarColor(pillar) }}>{pillar}</div>
                <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: pillarColor(pillar) }} />
                </div>
                <div className="text-[10px] font-mono text-muted-foreground w-5 text-right">{count}</div>
              </div>
            )
          })}
        </Card>

        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Best Performing</div>
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-xs text-muted-foreground">Income Route</span>
            <span className="text-xs font-bold text-gold-500">{stats.bestRoute}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-xs text-muted-foreground">Platform</span>
            <span className="text-xs font-bold text-foreground">{stats.bestPlatform}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-xs text-muted-foreground">Needs Action</span>
            <span className="text-xs font-bold text-foreground">{stats.needingAction} ideas</span>
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Quick Actions</div>
          <div className="flex flex-col gap-2">
            <Link href="/what-to-post"><Button variant="outline" size="sm" className="w-full justify-start"><Sparkles className="w-3.5 h-3.5" /> Generate this week's money plan</Button></Link>
            <Link href="/scripts"><Button variant="outline" size="sm" className="w-full justify-start"><RefreshCw className="w-3.5 h-3.5" /> Repurpose best content</Button></Link>
            <Link href="/income"><Button variant="outline" size="sm" className="w-full justify-start"><TrendingUp className="w-3.5 h-3.5" /> View Income Lab</Button></Link>
          </div>
        </Card>
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Priority Queue — Top 6</div>
          <Link href="/matrix" className="text-[11px] text-gold-500 font-bold flex items-center gap-0.5 hover:underline">View all <ArrowRight className="w-3 h-3" /></Link>
        </div>
        <div className="flex flex-col gap-2">
          {priorityQueue.map((idea) => (
            <Link
              key={idea.id}
              href={`/scripts?idea=${idea.id}`}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-extrabold font-mono flex-shrink-0"
                style={{ background: `${pillarColor(idea.pillar)}26`, color: pillarColor(idea.pillar) }}
              >
                {idea.priority_score}
              </div>
              <div className="flex-1 text-xs font-semibold text-foreground truncate">{idea.title}</div>
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground font-bold flex-shrink-0 hidden sm:inline">{idea.format}</span>
            </Link>
          ))}
        </div>
      </Card>
    </AppShell>
  )
}
