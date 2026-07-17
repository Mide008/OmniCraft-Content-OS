'use client'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'
import { EmptyState } from '@/components/shared/empty-state'
import { ShieldCheck, FileEdit } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function ProofPage() {
  const ideas = useStore((s) => s.ideas)
  const router = useRouter()
  const proofIdeas = [...ideas].filter((i) => i.pillar === 'Proof').sort((a, b) => b.priority_score - a.priority_score)

  return (
    <AppShell title="Proof Library">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-gold-500" /> Proof Library</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Case studies, project receipts, real outcomes. {proofIdeas.length} items.</p>
      </div>

      {proofIdeas.length === 0 ? (
        <EmptyState icon={ShieldCheck} title="No proof content yet" description="Proof posts are your highest-converting content — before/after, case studies, real outcomes." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {proofIdeas.map((idea) => (
            <Card key={idea.id} className="p-4">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 mb-2" />
              <div className="text-sm font-bold text-foreground mb-1.5 leading-snug">{idea.title}</div>
              <div className="text-[11px] text-muted-foreground mb-3">{idea.hook}</div>
              <Button size="sm" variant="primary" className="w-full" onClick={() => router.push(`/scripts?idea=${idea.id}`)}>
                <FileEdit className="w-3.5 h-3.5" /> Open in Script Studio
              </Button>
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  )
}
