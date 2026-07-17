'use client'
import { useState } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { Badge } from '@/components/ui/badge'
import { useStore } from '@/lib/store'
import { pillarColor, statusColor } from '@/components/shared/pillar-badge'
import { Kanban } from 'lucide-react'
import { IdeaEditorDialog } from '@/components/views/idea-editor-dialog'
import type { ContentStatus } from '@/types'
import { formatDate } from '@/lib/utils'

const STAGES: ContentStatus[] = ['Idea', 'Briefed', 'Scripted', 'Asset Ready', 'Filming/Designing', 'Editing', 'Scheduled', 'Published', 'Repurposed', 'Analyzed']

export default function PipelinePage() {
  const ideas = useStore((s) => s.ideas)
  const updateIdea = useStore((s) => s.updateIdea)
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [dragId, setDragId] = useState<string | null>(null)

  function handleDrop(stage: ContentStatus) {
    if (dragId) { updateIdea(dragId, { status: stage }); setDragId(null) }
  }

  return (
    <AppShell title="Pipeline">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><Kanban className="w-5 h-5 text-gold-500" /> Pipeline</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Drag cards between stages. Click to edit.</p>
      </div>

      <div className="flex gap-0 overflow-x-auto -mx-4 sm:-mx-6 px-4 sm:px-6 pb-3" style={{ minHeight: '60vh' }}>
        {STAGES.map((stage) => {
          const stageIdeas = ideas.filter((i) => i.status === stage)
          return (
            <div
              key={stage}
              className="min-w-[215px] max-w-[215px] flex-shrink-0 border-r border-border last:border-r-0 flex flex-col"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(stage)}
            >
              <div className="px-3 py-2.5 border-b border-border bg-secondary/40 flex items-center gap-2 flex-shrink-0">
                <span className="w-2 h-2 rounded-full" style={{ background: statusColor(stage) }} />
                <span className="text-[11px] font-bold" style={{ color: statusColor(stage) }}>{stage}</span>
                <span className="ml-auto text-[10px] font-mono text-muted-foreground">{stageIdeas.length}</span>
              </div>
              <div className="flex-1 p-2 flex flex-col gap-1.5 overflow-y-auto scrollbar-thin">
                {stageIdeas.map((idea) => (
                  <div
                    key={idea.id}
                    draggable
                    onDragStart={() => setDragId(idea.id)}
                    onClick={() => { setEditingId(idea.id); setEditorOpen(true) }}
                    className="p-2.5 rounded-lg bg-secondary/60 border border-border cursor-pointer hover:border-border/80 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="text-[11px] font-semibold text-foreground leading-snug mb-1.5">{idea.title}</div>
                    <div className="flex gap-1 flex-wrap">
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: `${pillarColor(idea.pillar)}26`, color: pillarColor(idea.pillar) }}>{idea.pillar}</span>
                    </div>
                    {idea.publish_date && <div className="text-[9px] text-muted-foreground font-mono mt-1.5">📅 {formatDate(idea.publish_date)}</div>}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <IdeaEditorDialog open={editorOpen} onOpenChange={setEditorOpen} ideaId={editingId} />
    </AppShell>
  )
}
