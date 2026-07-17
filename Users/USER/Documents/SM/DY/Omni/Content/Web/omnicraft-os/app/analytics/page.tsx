'use client'
import { useState, useMemo } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { useStore } from '@/lib/store'
import { PillarBadge } from '@/components/shared/pillar-badge'
import { EmptyState } from '@/components/shared/empty-state'
import { PLATFORMS } from '@/lib/seed-data'
import { BarChart3, Plus } from 'lucide-react'
import { toast } from 'sonner'
import type { Platform } from '@/types'

export default function AnalyticsPage() {
  const ideas = useStore((s) => s.ideas)
  const analytics = useStore((s) => s.analytics)
  const addAnalytics = useStore((s) => s.addAnalytics)
  const [open, setOpen] = useState(false)

  const totals = useMemo(() => {
    const impressions = analytics.reduce((a, x) => a + x.impressions, 0)
    const leads = analytics.reduce((a, x) => a + x.leads + x.inquiries, 0)
    const revenue = analytics.reduce((a, x) => a + x.revenue_generated, 0)
    const saves = analytics.reduce((a, x) => a + x.saves, 0)
    return { impressions, leads, revenue, saves }
  }, [analytics])

  const bestPillar = useMemo(() => {
    const byPillar: Record<string, number> = {}
    analytics.forEach((a) => {
      const idea = ideas.find((i) => i.id === a.content_idea_id)
      if (idea) byPillar[idea.pillar] = (byPillar[idea.pillar] || 0) + a.impressions
    })
    return Object.entries(byPillar).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'
  }, [analytics, ideas])

  const highLeadLowImpr = analytics.filter((a) => a.leads + a.inquiries > 0 && a.impressions < 1000)
  const highImprLowConv = analytics.filter((a) => a.impressions > 2000 && a.leads + a.inquiries === 0)

  return (
    <AppShell title="Analytics">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><BarChart3 className="w-5 h-5 text-gold-500" /> Analytics</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Track what's actually converting.</p>
        </div>
        <Button variant="primary" onClick={() => setOpen(true)}><Plus className="w-4 h-4" /> Log Post Performance</Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <Card className="p-3.5"><div className="text-2xl font-extrabold font-mono text-blue-400">{totals.impressions.toLocaleString()}</div><div className="text-[10px] text-muted-foreground uppercase font-bold mt-1">Impressions</div></Card>
        <Card className="p-3.5"><div className="text-2xl font-extrabold font-mono text-gold-500">{totals.saves.toLocaleString()}</div><div className="text-[10px] text-muted-foreground uppercase font-bold mt-1">Saves</div></Card>
        <Card className="p-3.5"><div className="text-2xl font-extrabold font-mono text-emerald-400">{totals.leads}</div><div className="text-[10px] text-muted-foreground uppercase font-bold mt-1">Leads / Inquiries</div></Card>
        <Card className="p-3.5"><div className="text-2xl font-extrabold font-mono text-orange-400">£{totals.revenue.toLocaleString()}</div><div className="text-[10px] text-muted-foreground uppercase font-bold mt-1">Revenue Tracked</div></Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2">Best-Performing Pillar</div>
          <div className="text-lg font-bold text-gold-500">{bestPillar}</div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2">High Impressions, Low Conversion</div>
          <div className="text-lg font-bold text-foreground">{highImprLowConv.length} posts</div>
          <div className="text-[11px] text-muted-foreground mt-1">Reach without conversion — try a sharper CTA.</div>
        </Card>
      </div>

      {analytics.length === 0 ? (
        <EmptyState icon={BarChart3} title="No analytics logged yet" description="Add performance data after you post to track what works." action={<Button variant="primary" onClick={() => setOpen(true)}><Plus className="w-4 h-4" /> Log First Post</Button>} />
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-secondary/40">
                {['Post', 'Platform', 'Impr.', 'Saves', 'Leads', 'Revenue'].map((h) => (
                  <th key={h} className="text-left px-3 py-2 text-[9px] uppercase tracking-wide text-muted-foreground font-bold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {analytics.map((a) => {
                const idea = ideas.find((i) => i.id === a.content_idea_id)
                return (
                  <tr key={a.id} className="border-b border-border hover:bg-secondary/30">
                    <td className="px-3 py-2.5 font-semibold text-foreground max-w-[200px] truncate">{idea?.title || a.content_idea_id}</td>
                    <td className="px-3 py-2.5 text-muted-foreground">{a.platform}</td>
                    <td className="px-3 py-2.5 font-mono">{a.impressions.toLocaleString()}</td>
                    <td className="px-3 py-2.5 font-mono">{a.saves}</td>
                    <td className="px-3 py-2.5 font-mono text-emerald-400">{a.leads + a.inquiries}</td>
                    <td className="px-3 py-2.5 font-mono text-gold-500">£{a.revenue_generated}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Card>
      )}

      <LogPerformanceDialog open={open} onOpenChange={setOpen} />
    </AppShell>
  )
}

function LogPerformanceDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const ideas = useStore((s) => s.ideas)
  const addAnalytics = useStore((s) => s.addAnalytics)
  const updateIdea = useStore((s) => s.updateIdea)
  const [ideaId, setIdeaId] = useState('')
  const [platform, setPlatform] = useState<Platform>('LinkedIn')
  const [fields, setFields] = useState({ impressions: 0, likes: 0, comments: 0, saves: 0, shares: 0, follows: 0, leads: 0, inquiries: 0, revenue_generated: 0 })

  function save() {
    if (!ideaId) { toast.error('Select a post.'); return }
    addAnalytics({ content_idea_id: ideaId, platform, ...fields })
    updateIdea(ideaId, { status: 'Analyzed' })
    toast.success('Logged.')
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>Log Post Performance</DialogTitle></DialogHeader>
        <div className="p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Post</label>
            <Select value={ideaId} onValueChange={setIdeaId}>
              <SelectTrigger><SelectValue placeholder="Select a post…" /></SelectTrigger>
              <SelectContent>{ideas.map((i) => <SelectItem key={i.id} value={i.id}>{i.title.slice(0, 60)}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Platform</label>
            <Select value={platform} onValueChange={(v: any) => setPlatform(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{PLATFORMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(fields) as (keyof typeof fields)[]).map((k) => (
              <div key={k} className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{k.replace('_', ' ')}</label>
                <Input type="number" value={fields[k]} onChange={(e) => setFields((f) => ({ ...f, [k]: Number(e.target.value) }))} />
              </div>
            ))}
          </div>
        </div>
        <DialogFooter><Button variant="primary" onClick={save} className="ml-auto">Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
