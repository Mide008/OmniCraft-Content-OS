'use client'
import { useState } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/store'
import { useCopy } from '@/hooks/use-copy'
import { PLATFORMS, CONTENT_FORMATS, INCOME_ROUTES, INTENTS } from '@/lib/seed-data'
import type { GenerateRequest, GenerateResponse, CreationMode, Platform, ContentFormat, Intent, IncomeRoute } from '@/types'
import { Sparkles, Copy, Save, RefreshCw, Loader2, Zap, Globe, Plane, TrendingUp, Image as ImageIcon, Video, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'
import { localGenerate } from '@/lib/generators/local'

const TIMEFRAMES = [
  { id: 'today', label: 'Today' }, { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'this-week', label: 'This Week' }, { id: 'this-month', label: 'This Month' },
] as const

const MODES: { id: CreationMode; label: string }[] = [
  { id: 'no-asset', label: 'No Asset' },
  { id: 'existing-asset', label: 'Use Existing Asset' },
  { id: 'uploaded-asset', label: 'Use Uploaded Asset' },
  { id: 'trend', label: 'Use Trend' },
  { id: 'past-performance', label: 'Use Past Performance' },
  { id: 'income-goal', label: 'Use Income Goal' },
]

export default function WhatToPostPage() {
  const { copy } = useCopy()
  const addIdea = useStore((s) => s.addIdea)
  const assets = useStore((s) => s.assets)

  const [timeframe, setTimeframe] = useState<typeof TIMEFRAMES[number]['id']>('today')
  const [mode, setMode] = useState<CreationMode>('no-asset')
  const [platform, setPlatform] = useState<Platform>('LinkedIn')
  const [contentType, setContentType] = useState<ContentFormat>('LinkedIn Post')
  const [intent, setIntent] = useState<Intent>('build-authority')
  const [incomeRoute, setIncomeRoute] = useState<IncomeRoute>('Portfolio Authority')
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<GenerateResponse | null>(null)

  async function handleGenerate() {
    if (!topic.trim()) { toast.error('Enter a topic, observation, or idea first.'); return }
    setLoading(true)
    const req: GenerateRequest = {
      mode, timeframe, platform, contentType, intent, incomeRoute, topic,
      tone: 'Senior International Designer', ctaTone: 'Soft Lead', outputType: 'linkedin_post',
    }
    try {
      const res = await fetch('/api/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(req),
      })
      if (res.ok) { setResult(await res.json()); toast.success('Content generated.') }
      else { setResult(localGenerate(req)); toast.success('Generated using local engine.') }
    } catch {
      setResult(localGenerate(req))
      toast.success('Generated using local engine (offline-safe).')
    }
    setLoading(false)
  }

  function handleSaveToMatrix() {
    if (!result) return
    addIdea({
      title: topic.slice(0, 90),
      pillar: intent.includes('authority') ? 'Authority' : intent.includes('audit') || intent.includes('sell') ? 'Perspective' : 'Behind-the-Build',
      platform, format: contentType, intent, income_route: incomeRoute,
      input_text: topic, hook: result.fullContent.split('\n\n')[0],
      core_point: result.strategy, soft_cta: result.softCTA, direct_cta: result.directCTA,
      status: 'Scripted', priority_score: 30 - result.incomeDistanceScore * 2,
      income_distance_score: result.incomeDistanceScore,
      notes: result.fullContent,
    })
    toast.success('Saved to Content Matrix.')
  }

  return (
    <AppShell title="What Should I Post?">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-gold-500" /> What Should I Post?
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">Based on who you are, what you can do, and what moves you closer to money.</p>
      </div>

      <Card className="p-4 mb-5">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <Field label="Timeframe">
            <Select value={timeframe} onValueChange={(v: any) => setTimeframe(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{TIMEFRAMES.map((t) => <SelectItem key={t.id} value={t.id}>{t.label}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Creation Mode">
            <Select value={mode} onValueChange={(v: any) => setMode(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{MODES.map((m) => <SelectItem key={m.id} value={m.id}>{m.label}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Platform">
            <Select value={platform} onValueChange={(v: any) => setPlatform(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{PLATFORMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Content Type">
            <Select value={contentType} onValueChange={(v: any) => setContentType(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{CONTENT_FORMATS.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Intent">
            <Select value={intent} onValueChange={(v: any) => setIntent(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{INTENTS.map((i) => <SelectItem key={i.id} value={i.id}>{i.label}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Income Route">
            <Select value={incomeRoute} onValueChange={(v: any) => setIncomeRoute(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{INCOME_ROUTES.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
        </div>

        <Field label="Your topic, opinion, observation, or idea">
          <Textarea
            value={topic} onChange={(e) => setTopic(e.target.value)} rows={3}
            placeholder='e.g. "A flyer is not a dumping ground" or "Most dashboards show data but do not help people decide"'
          />
        </Field>

        <div className="flex justify-end mt-4">
          <Button variant="primary" onClick={handleGenerate} disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? 'Generating…' : 'Generate Content'}
          </Button>
        </div>
      </Card>

      {result && <GeneratedResultPanel result={result} onCopy={copy} onSave={handleSaveToMatrix} onRegenerate={handleGenerate} />}
    </AppShell>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{label}</label>
      {children}
    </div>
  )
}

function GeneratedResultPanel({
  result, onCopy, onSave, onRegenerate,
}: { result: GenerateResponse; onCopy: (t: string, l?: string) => void; onSave: () => void; onRegenerate: () => void }) {
  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <InsightCard icon={Zap} label="Strategy" text={result.strategy} />
        <InsightCard icon={Globe} label="Global Client Angle" text={result.globalClientAngle} />
        <InsightCard icon={Plane} label="Relocation/Career Angle" text={result.relocationCareerAngle} />
        <InsightCard icon={TrendingUp} label="Why This Moves You To Money" text={result.whyThisCanMoveCloserToMoney} />
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wide text-gold-500">Full Copy-Paste-Ready Content</span>
            <Badge variant="gold">{result.provider}</Badge>
            <Badge variant="outline">Income distance: {result.incomeDistanceScore}/10</Badge>
          </div>
          <div className="flex gap-1.5">
            <Button size="sm" variant="outline" onClick={() => onCopy(result.fullContent)}><Copy className="w-3.5 h-3.5" /> Copy</Button>
            <Button size="sm" variant="outline" onClick={onRegenerate}><RefreshCw className="w-3.5 h-3.5" /> Regenerate</Button>
            <Button size="sm" variant="primary" onClick={onSave}><Save className="w-3.5 h-3.5" /> Save</Button>
          </div>
        </div>
        <div className="rounded-xl bg-secondary/60 border border-border p-4 text-[13px] leading-relaxed whitespace-pre-wrap font-mono text-foreground">
          {result.fullContent}
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2.5">Alternate Hooks</div>
          <div className="flex flex-col gap-2">
            {result.alternateHooks.map((h, i) => (
              <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-secondary/50 text-xs text-foreground">
                <span className="flex-1">{h}</span>
                <button onClick={() => onCopy(h)} className="text-muted-foreground hover:text-gold-500"><Copy className="w-3 h-3" /></button>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2.5">CTAs & Offer</div>
          <CTARow label="Soft CTA" text={result.softCTA} onCopy={onCopy} />
          <CTARow label="Direct CTA" text={result.directCTA} onCopy={onCopy} />
          <CTARow label="Suggested Offer" text={result.suggestedOffer} onCopy={onCopy} />
        </Card>
      </div>

      <Card className="p-4">
        <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2.5 flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5" /> Visual Direction & Production Notes
        </div>
        <p className="text-xs text-muted-foreground mb-2 leading-relaxed">{result.visualDirection}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{result.productionNotes}</p>
      </Card>

      {result.xThread?.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">X Thread Version</span>
            <Button size="xs" variant="outline" onClick={() => onCopy(result.xThread.join('\n\n'))}><Copy className="w-3 h-3" /> Copy all</Button>
          </div>
          <div className="flex flex-col gap-2">
            {result.xThread.map((tweet, i) => (
              <div key={i} className="p-2.5 rounded-lg bg-secondary/50 text-xs leading-relaxed">{tweet}</div>
            ))}
          </div>
        </Card>
      )}

      {result.carouselSlides?.length > 0 && (
        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2.5">Carousel Slide Copy</div>
          <div className="grid sm:grid-cols-2 gap-2">
            {result.carouselSlides.map((s) => (
              <div key={s.slideNumber} className="p-3 rounded-lg bg-secondary/50">
                <div className="text-[9px] font-mono text-gold-500 mb-1">SLIDE {s.slideNumber}</div>
                <div className="text-xs font-bold text-foreground mb-1">{s.headline}</div>
                <div className="text-[11px] text-muted-foreground">{s.body}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-4">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2.5">
          <Video className="w-3.5 h-3.5" /> Short Video Script
        </div>
        <pre className="text-xs leading-relaxed whitespace-pre-wrap text-foreground font-mono">{result.shortVideoScript}</pre>
      </Card>

      <div className="grid sm:grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2.5">
            <RotateCcw className="w-3.5 h-3.5" /> Repurpose Plan
          </div>
          <div className="flex flex-col gap-1.5">
            {result.repurposePlan.map((r, i) => (
              <div key={i} className="text-xs p-2 rounded-lg bg-secondary/50">
                <span className="font-bold text-foreground">{r.format}</span>
                <span className="text-muted-foreground"> on {r.platform} — {r.angle}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-2.5">Follow-Up Post Ideas</div>
          <div className="flex flex-col gap-1.5">
            {result.followUpIdeas.map((f, i) => <div key={i} className="text-xs p-2 rounded-lg bg-secondary/50 text-foreground">{f}</div>)}
          </div>
        </Card>
      </div>
    </div>
  )
}

function InsightCard({ icon: Icon, label, text }: { icon: any; label: string; text: string }) {
  return (
    <Card className="p-3.5">
      <div className="flex items-center gap-1.5 mb-2">
        <Icon className="w-3.5 h-3.5 text-gold-500" />
        <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{label}</span>
      </div>
      <p className="text-[11.5px] text-foreground leading-relaxed">{text}</p>
    </Card>
  )
}

function CTARow({ label, text, onCopy }: { label: string; text: string; onCopy: (t: string) => void }) {
  return (
    <div className="mb-2.5 last:mb-0">
      <div className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground mb-1">{label}</div>
      <div className="flex items-start gap-2 p-2 rounded-lg bg-secondary/50">
        <span className="flex-1 text-xs text-foreground">{text}</span>
        <button onClick={() => onCopy(text)} className="text-muted-foreground hover:text-gold-500 flex-shrink-0"><Copy className="w-3 h-3" /></button>
      </div>
    </div>
  )
}
