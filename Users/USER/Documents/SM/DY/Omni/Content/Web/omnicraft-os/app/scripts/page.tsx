'use client'
import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useStore } from '@/lib/store'
import { useCopy } from '@/hooks/use-copy'
import { PillarBadge, StatusBadge } from '@/components/shared/pillar-badge'
import { EmptyState } from '@/components/shared/empty-state'
import { localGenerate } from '@/lib/generators/local'
import type { ContentIdea, OutputType, ContentTone } from '@/types'
import { FileEdit, Copy, RefreshCw, Sparkles, Loader2, Save, Wand2 } from 'lucide-react'
import { toast } from 'sonner'

const OUTPUT_TABS: { id: OutputType; label: string }[] = [
  { id: 'linkedin_post', label: 'LinkedIn Post' },
  { id: 'x_thread', label: 'X Thread' },
  { id: 'instagram_caption', label: 'IG Caption' },
  { id: 'carousel_copy', label: 'Carousel' },
  { id: 'short_video_script', label: 'Short Video' },
  { id: 'case_study' as OutputType, label: 'Case Study' },
  { id: 'cold_dm', label: 'Cold DM' },
  { id: 'offer_copy', label: 'Offer Post' },
  { id: 'newsletter', label: 'Newsletter' },
]

const HUMANIZER_ACTIONS = [
  'Make it more human', 'Make it more senior', 'Make it less salesy', 'Make it sharper',
  'Make it more international', 'Make it stronger for X', 'Make it stronger for LinkedIn',
  'Make it shorter', 'Make it more detailed', 'Add more personal experience',
  'Add a softer CTA', 'Add a paid audit angle', 'Add relocation/career angle',
]

function ScriptStudioInner() {
  const params = useSearchParams()
  const preselect = params.get('idea')
  const ideas = useStore((s) => s.ideas)
  const updateIdea = useStore((s) => s.updateIdea)
  const { copy } = useCopy()

  const sorted = useMemo(() => [...ideas].sort((a, b) => b.priority_score - a.priority_score), [ideas])
  const [selectedId, setSelectedId] = useState<string | null>(preselect || sorted[0]?.id || null)
  const [activeTab, setActiveTab] = useState<OutputType>('linkedin_post')
  const [loading, setLoading] = useState(false)
  const [outputs, setOutputs] = useState<Record<string, string>>({})

  const idea = sorted.find((i) => i.id === selectedId)
  const outputKey = `${selectedId}_${activeTab}`
  const currentOutput = outputs[outputKey] || idea?.notes || ''

  async function generate() {
    if (!idea) return
    setLoading(true)
    try {
      const result = localGenerate({
        mode: 'no-asset', timeframe: 'today', platform: idea.platform, contentType: idea.format,
        intent: idea.intent, incomeRoute: idea.income_route, topic: idea.title,
        tone: 'Senior International Designer', ctaTone: 'Soft Lead', outputType: activeTab,
      })
      const text =
        activeTab === 'x_thread' ? result.xThread.join('\n\n') :
        activeTab === 'short_video_script' ? result.shortVideoScript :
        activeTab === 'carousel_copy' ? result.carouselSlides.map(s => `SLIDE ${s.slideNumber}: ${s.headline}\n${s.body}`).join('\n\n') :
        activeTab === 'offer_copy' ? `${result.fullContent}\n\n${result.directCTA}` :
        activeTab === 'cold_dm' ? `Hi — I saw your work on [project]. ${result.softCTA}\n\n${result.directCTA}` :
        result.fullContent
      setOutputs((o) => ({ ...o, [outputKey]: text }))
      updateIdea(idea.id, { status: idea.status === 'Idea' ? 'Scripted' : idea.status })
      toast.success('Generated.')
    } finally { setLoading(false) }
  }

  function humanize(action: string) {
    if (!currentOutput) { toast.error('Generate content first.'); return }
    let text = currentOutput
    if (action.includes('shorter')) text = text.split('\n\n').slice(0, Math.ceil(text.split('\n\n').length * 0.6)).join('\n\n')
    if (action.includes('sharper') || action.includes('less salesy')) text = text.replace(/I think |very |really |just /gi, '')
    if (action.includes('senior')) text = text.replace(/I'm /g, 'I am ').replace(/don't/g, 'do not').replace(/can't/g, 'cannot')
    if (action.includes('personal experience')) text += `\n\nThis comes from direct work — not theory. I have seen this exact pattern across real estate, brand, and product projects.`
    if (action.includes('softer CTA')) text += `\n\nNo pressure either way — happy to share more thinking on this if useful.`
    if (action.includes('paid audit')) text += `\n\nIf this resonates and you want a second pair of eyes on your own materials, I offer paid audits.`
    if (action.includes('relocation')) text += `\n\nThis is also the kind of thinking I bring to international and remote projects.`
    setOutputs((o) => ({ ...o, [outputKey]: text }))
    toast.success(action)
  }

  function saveToIdea() {
    if (!idea) return
    updateIdea(idea.id, { notes: currentOutput, status: 'Scripted' })
    toast.success('Saved to idea.')
  }

  if (!idea) {
    return <EmptyState icon={FileEdit} title="No ideas yet" description="Create your first content idea in the Content Matrix." />
  }

  return (
    <div className="grid lg:grid-cols-[260px_1fr] gap-0 -mx-4 sm:-mx-6 -mt-5" style={{ minHeight: 'calc(100vh - 160px)' }}>
      <div className="border-r border-border bg-card/30 overflow-y-auto scrollbar-thin max-h-[40vh] lg:max-h-none lg:h-auto">
        {sorted.map((i) => (
          <button
            key={i.id}
            onClick={() => setSelectedId(i.id)}
            className={`w-full text-left px-4 py-3 border-b border-border transition-colors ${selectedId === i.id ? 'bg-gold-500/8 border-l-2 border-l-gold-500' : 'hover:bg-secondary/50'}`}
          >
            <div className="text-xs font-semibold text-foreground leading-snug mb-1.5 line-clamp-2">{i.title}</div>
            <div className="flex gap-1 flex-wrap">
              <PillarBadge pillar={i.pillar} />
              {i.notes ? <Badge variant="green">✓</Badge> : <Badge variant="red">Draft</Badge>}
            </div>
          </button>
        ))}
      </div>

      <div className="flex flex-col px-4 sm:px-6 pt-5">
        <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
          <div>
            <div className="text-sm font-bold text-foreground mb-1.5">{idea.title}</div>
            <div className="flex gap-1.5 flex-wrap">
              <PillarBadge pillar={idea.pillar} />
              <StatusBadge status={idea.status} />
              <Badge variant="outline">{idea.platform}</Badge>
            </div>
          </div>
          <div className="flex gap-1.5">
            <Button size="sm" variant="outline" onClick={() => copy(currentOutput)}><Copy className="w-3.5 h-3.5" /> Copy</Button>
            <Button size="sm" variant="outline" onClick={generate} disabled={loading}>
              {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />} Regenerate
            </Button>
            <Button size="sm" variant="primary" onClick={saveToIdea}><Save className="w-3.5 h-3.5" /> Save</Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={(v: any) => setActiveTab(v)}>
          <TabsList>
            {OUTPUT_TABS.map((t) => <TabsTrigger key={t.id} value={t.id}>{t.label}</TabsTrigger>)}
          </TabsList>
          <TabsContent value={activeTab} className="pt-4">
            {!currentOutput ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Sparkles className="w-7 h-7 text-gold-500 mb-3" />
                <div className="text-sm font-bold text-foreground mb-1">No {OUTPUT_TABS.find(t => t.id === activeTab)?.label} yet</div>
                <div className="text-xs text-muted-foreground mb-4">Generate copy-paste-ready content for this format.</div>
                <Button variant="primary" onClick={generate} disabled={loading}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} Generate
                </Button>
              </div>
            ) : (
              <>
                <div className="rounded-xl bg-secondary/60 border border-border p-4 text-[13px] leading-relaxed whitespace-pre-wrap font-mono text-foreground mb-3">
                  {currentOutput}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {HUMANIZER_ACTIONS.map((a) => (
                    <button
                      key={a}
                      onClick={() => humanize(a)}
                      className="px-2.5 py-1 rounded-full text-[10px] font-semibold border border-border text-muted-foreground hover:text-gold-500 hover:border-gold-500/40 transition-colors flex items-center gap-1"
                    >
                      <Wand2 className="w-2.5 h-2.5" /> {a}
                    </button>
                  ))}
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function ScriptStudioPage() {
  return (
    <AppShell title="Script Studio">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><FileEdit className="w-5 h-5 text-gold-500" /> Script Studio</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Generate, edit, save, and copy content for every platform.</p>
      </div>
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading…</div>}>
        <ScriptStudioInner />
      </Suspense>
    </AppShell>
  )
}
