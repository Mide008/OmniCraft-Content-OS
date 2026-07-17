'use client'
import { useState } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/store'
import { Radar, Plus, Sparkles, ExternalLink, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const NICHE_OPPORTUNITIES = [
  { title: 'Design Engineer positioning content', why: 'Few designers claim this hybrid title. You can own it.' },
  { title: 'Real estate marketing trust signals', why: 'Direct application of your Chase Real Estate experience.' },
  { title: 'AI-assisted product building for non-technical founders', why: 'Trending globally. Your actual daily workflow, not theory.' },
  { title: 'Print discipline applied to digital design', why: 'A genuinely unusual angle most digital-only designers cannot speak to.' },
  { title: 'Before/after client work showcases', why: 'Highest save rates. Drives studio enquiries directly.' },
  { title: 'Nigerian creative business positioning', why: 'Gap in the market. You can speak to this with real authority.' },
]

const SOURCES = ['Hacker News', 'GitHub Trending', 'Dev.to', 'Product Hunt', 'YouTube', 'X', 'LinkedIn', 'Behance / Dribbble', 'Google Trends', 'Manual Note']

export default function TrendsPage() {
  const trends = useStore((s) => s.trends)
  const addTrend = useStore((s) => s.addTrend)
  const deleteTrend = useStore((s) => s.deleteTrend)
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [source, setSource] = useState('Manual Note')
  const [summary, setSummary] = useState('')

  function handleAdd() {
    if (!title.trim()) { toast.error('Title required.'); return }
    addTrend({
      title, url, source, summary,
      content_angle: `How this connects to your work: ${summary.slice(0, 100)}`,
      relevance_score: 6,
    })
    setTitle(''); setUrl(''); setSummary('')
    toast.success('Trend added.')
  }

  return (
    <AppShell title="Trend Radar">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><Radar className="w-5 h-5 text-gold-500" /> Trend Radar</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Paste a trend or link. Get it remixed into your own content angle.</p>
      </div>

      <Card className="p-4 mb-6">
        <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Add a Trend</div>
        <div className="grid sm:grid-cols-2 gap-3 mb-3">
          <Input placeholder="Trend title or headline" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input placeholder="Link (optional)" value={url} onChange={(e) => setUrl(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {SOURCES.map((s) => (
            <button
              key={s}
              onClick={() => setSource(s)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${source === s ? 'bg-gold-500 text-[#0a0a0a] border-gold-500' : 'border-border text-muted-foreground'}`}
            >
              {s}
            </button>
          ))}
        </div>
        <Textarea placeholder="What is this trend about? Why does it matter?" value={summary} onChange={(e) => setSummary(e.target.value)} rows={2} className="mb-3" />
        <Button variant="primary" onClick={handleAdd}><Plus className="w-4 h-4" /> Add Trend</Button>
      </Card>

      <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Your Niche Opportunities</div>
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {NICHE_OPPORTUNITIES.map((n, i) => (
          <Card key={i} className="p-3.5 flex items-center gap-3">
            <div className="text-lg font-extrabold text-gold-500 font-mono w-6 flex-shrink-0">{i + 1}</div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-foreground mb-0.5">{n.title}</div>
              <div className="text-[11px] text-muted-foreground">{n.why}</div>
            </div>
            <Button size="xs" variant="primary" onClick={() => router.push(`/what-to-post?topic=${encodeURIComponent(n.title)}`)}>Use →</Button>
          </Card>
        ))}
      </div>

      {trends.length > 0 && (
        <>
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Your Saved Trends</div>
          <div className="flex flex-col gap-2">
            {trends.map((t) => (
              <Card key={t.id} className="p-3.5 flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-foreground">{t.title}</span>
                    <Badge variant="outline">{t.source}</Badge>
                    {t.url && <a href={t.url} target="_blank" className="text-gold-500"><ExternalLink className="w-3 h-3" /></a>}
                  </div>
                  <p className="text-[11px] text-muted-foreground">{t.summary}</p>
                </div>
                <div className="flex gap-1.5 flex-shrink-0">
                  <Button size="xs" variant="primary" onClick={() => router.push(`/what-to-post?topic=${encodeURIComponent(t.title)}`)}><Sparkles className="w-3 h-3" /></Button>
                  <Button size="xs" variant="outline" onClick={() => deleteTrend(t.id)}><Trash2 className="w-3 h-3" /></Button>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </AppShell>
  )
}
