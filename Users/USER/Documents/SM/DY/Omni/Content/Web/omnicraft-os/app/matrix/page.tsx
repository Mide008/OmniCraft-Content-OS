'use client'
import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { AppShell } from '@/components/layout/app-shell'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { IdeaCard } from '@/components/shared/idea-card'
import { EmptyState } from '@/components/shared/empty-state'
import { statusColor } from '@/components/shared/pillar-badge'
import { useStore } from '@/lib/store'
import { PILLARS, PLATFORMS, CONTENT_FORMATS } from '@/lib/seed-data'
import { Search, Plus, Grid3x3 } from 'lucide-react'
import { IdeaEditorDialog } from '@/components/views/idea-editor-dialog'
import type { ContentStatus, Pillar } from '@/types'

const STAGES: ContentStatus[] = ['Idea', 'Briefed', 'Scripted', 'Asset Ready', 'Filming/Designing', 'Editing', 'Scheduled', 'Published', 'Repurposed', 'Analyzed']

export default function MatrixPage() {
  const ideas = useStore((s) => s.ideas)
  const router = useRouter()

  const [search, setSearch] = useState('')
  const [pillarFilter, setPillarFilter] = useState<string>('All')
  const [stageFilter, setStageFilter] = useState<string>('All')
  const [formatFilter, setFormatFilter] = useState<string>('All')
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return ideas.filter((i) => {
      if (pillarFilter !== 'All' && i.pillar !== pillarFilter) return false
      if (stageFilter !== 'All' && i.status !== stageFilter) return false
      if (formatFilter !== 'All' && i.format !== formatFilter) return false
      if (search) {
        const q = search.toLowerCase()
        if (!i.title.toLowerCase().includes(q) && !i.hook.toLowerCase().includes(q)) return false
      }
      return true
    })
  }, [ideas, pillarFilter, stageFilter, formatFilter, search])

  return (
    <AppShell title="Content Matrix">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><Grid3x3 className="w-5 h-5 text-gold-500" /> Content Matrix</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{filtered.length} of {ideas.length} ideas</p>
        </div>
        <Button variant="primary" onClick={() => { setEditingId(null); setEditorOpen(true) }}><Plus className="w-4 h-4" /> New Idea</Button>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
        <Input placeholder="Search ideas…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="flex items-center gap-3 overflow-x-auto scrollbar-thin pb-3 mb-2">
        {STAGES.map((s) => (
          <div key={s} className="flex items-center gap-1.5 flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusColor(s) }} />
            <span className="text-[10px] text-muted-foreground">{s}</span>
            <span className="text-xs font-extrabold font-mono" style={{ color: statusColor(s) }}>{ideas.filter((i) => i.status === s).length}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        <Chip active={pillarFilter === 'All'} onClick={() => setPillarFilter('All')}>All Pillars</Chip>
        {PILLARS.map((p) => <Chip key={p} active={pillarFilter === p} onClick={() => setPillarFilter(p)}>{p}</Chip>)}
        <div className="w-px h-5 bg-border mx-1" />
        <Chip active={formatFilter === 'All'} onClick={() => setFormatFilter('All')}>All Formats</Chip>
        {CONTENT_FORMATS.slice(0, 6).map((f) => <Chip key={f} active={formatFilter === f} onClick={() => setFormatFilter(f)}>{f}</Chip>)}
        <div className="w-px h-5 bg-border mx-1" />
        <Chip active={stageFilter === 'All'} onClick={() => setStageFilter('All')}>All Stages</Chip>
        {STAGES.slice(0, 6).map((s) => <Chip key={s} active={stageFilter === s} onClick={() => setStageFilter(s)}>{s}</Chip>)}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Grid3x3} title="No ideas match your filters" description="Try clearing a filter or create a new idea." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} onClick={() => { setEditingId(idea.id); setEditorOpen(true) }} />
          ))}
        </div>
      )}

      <IdeaEditorDialog open={editorOpen} onOpenChange={setEditorOpen} ideaId={editingId} />
    </AppShell>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all whitespace-nowrap ${
        active ? 'bg-gradient-to-br from-gold-500/20 to-gold-300/10 border-gold-500/40 text-gold-500' : 'border-border text-muted-foreground hover:text-foreground'
      }`}
    >
      {children}
    </button>
  )
}
