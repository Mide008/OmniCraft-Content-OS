'use client'
import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/store'
import { TrendingUp, Sparkles } from 'lucide-react'

const INCOME_OPPORTUNITIES = [
  { title: 'A flyer is not a dumping ground', platform: 'LinkedIn', format: 'LinkedIn Post', route: 'Paid Audit', audience: 'Business owners, real estate agencies', why: 'Demonstrates expertise in a relatable, visual problem. Easy to attach a paid audit offer.', difficulty: 'Low', distance: 2 },
  { title: 'Most dashboards show data but do not help decisions', platform: 'LinkedIn', format: 'LinkedIn Post', route: 'Paid Audit', audience: 'Startup founders, product teams', why: 'Speaks directly to a UX audit opportunity. Founders self-identify the problem.', difficulty: 'Low', distance: 2 },
  { title: 'Real estate design must sell trust first', platform: 'LinkedIn', format: 'LinkedIn Post', route: 'Design Service', audience: 'Real estate developers, agencies', why: 'Directly applicable to your Chase Real Estate experience. High-ticket service angle.', difficulty: 'Medium', distance: 3 },
  { title: 'How I use AI to generate PRDs', platform: 'LinkedIn', format: 'Behind-the-Build', route: 'AI Workflow Setup', audience: 'Creative studios, founders', why: 'Positions you as ahead of the curve. Attracts AI workflow consulting interest.', difficulty: 'Low', distance: 4 },
  { title: 'What foreign clients look for in remote designers', platform: 'LinkedIn', format: 'LinkedIn Post', route: 'Foreign Client Lead', audience: 'International founders, agencies', why: 'Directly speaks to your target client. Builds trust before they reach out.', difficulty: 'Low', distance: 3 },
  { title: 'Building apps with vibe coding as a designer', platform: 'LinkedIn', format: 'Behind-the-Build', route: 'Vibe Coding / App', audience: 'Non-technical founders', why: 'Niche positioning — few designers can credibly claim this. High-value service.', difficulty: 'Medium', distance: 3 },
  { title: 'How to position yourself for relocation through content', platform: 'LinkedIn', format: 'LinkedIn Post', route: 'Career/Relocation', audience: 'Hiring managers, recruiters', why: 'Builds the evidence trail recruiters look for. Compounds over time.', difficulty: 'Low', distance: 6 },
  { title: 'Why most social media designs look the same', platform: 'Instagram', format: 'Instagram Carousel', route: 'Platform Monetization', audience: 'Small business owners', why: 'High shareability. Builds platform following that compounds into monetization.', difficulty: 'Low', distance: 7 },
]

export default function IncomeLabPage() {
  const ideas = useStore((s) => s.ideas)
  const router = useRouter()

  const routeBreakdown = useMemo(() => {
    const counts: Record<string, number> = {}
    ideas.forEach((i) => { counts[i.income_route] = (counts[i.income_route] || 0) + 1 })
    return Object.entries(counts).sort((a, b) => b[1] - a[1])
  }, [ideas])

  return (
    <AppShell title="Income Lab">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><TrendingUp className="w-5 h-5 text-gold-500" /> Income Lab</h1>
        <p className="text-sm text-muted-foreground mt-0.5">What content can move you closer to money?</p>
      </div>

      <Card className="p-4 mb-6">
        <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Your Content-to-Income Map</div>
        <div className="flex flex-col gap-2">
          {routeBreakdown.map(([route, count]) => (
            <div key={route} className="flex items-center gap-3">
              <div className="w-40 text-xs text-foreground truncate">{route}</div>
              <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                <div className="h-full gold-gradient rounded-full" style={{ width: `${(count / ideas.length) * 100}%` }} />
              </div>
              <div className="text-xs font-mono text-muted-foreground w-6 text-right">{count}</div>
            </div>
          ))}
        </div>
      </Card>

      <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Income Opportunities — Ranked by Closeness to Money</div>
      <div className="grid lg:grid-cols-2 gap-3">
        {INCOME_OPPORTUNITIES.sort((a, b) => a.distance - b.distance).map((op, i) => (
          <Card key={i} className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="text-sm font-bold text-foreground leading-snug flex-1">{op.title}</div>
              <Badge variant={op.distance <= 3 ? 'green' : op.distance <= 5 ? 'gold' : 'outline'}>
                {op.distance <= 3 ? '🔥 Close' : op.distance <= 5 ? 'Medium' : 'Long-term'}
              </Badge>
            </div>
            <div className="flex gap-1.5 flex-wrap mb-2.5">
              <Badge variant="outline">{op.platform}</Badge>
              <Badge variant="outline">{op.format}</Badge>
              <Badge variant="gold">💰 {op.route}</Badge>
            </div>
            <div className="text-[11px] text-muted-foreground mb-1"><span className="font-semibold text-foreground">Audience:</span> {op.audience}</div>
            <div className="text-[11px] text-muted-foreground mb-3">{op.why}</div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">Difficulty: <span className="font-bold text-foreground">{op.difficulty}</span></span>
              <Button size="sm" variant="primary" onClick={() => router.push(`/what-to-post?topic=${encodeURIComponent(op.title)}`)}>
                <Sparkles className="w-3.5 h-3.5" /> Generate Content
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  )
}
