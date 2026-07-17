'use client'
import { Card } from '@/components/ui/card'
import { PillarBadge, StatusBadge, pillarColor } from './pillar-badge'
import { ScoreMeter } from './score-meter'
import type { ContentIdea } from '@/types'
import { cn, formatDate } from '@/lib/utils'
import { CalendarDays } from 'lucide-react'

export function IdeaCard({ idea, onClick, selected }: { idea: ContentIdea; onClick?: () => void; selected?: boolean }) {
  return (
    <Card
      onClick={onClick}
      className={cn(
        'relative overflow-hidden cursor-pointer hover:border-border/80 hover:-translate-y-0.5 hover:shadow-lg transition-all p-3.5 pl-4',
        selected && 'border-gold-500/50 shadow-[0_0_0_1px_rgba(201,152,58,0.25)]'
      )}
    >
      <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: pillarColor(idea.pillar) }} />
      <div className="text-[9px] font-mono text-muted-foreground mb-1.5">
        #{idea.id.replace('idea_', '').slice(0, 6)} · Score {idea.priority_score}
      </div>
      <div className="text-[13px] font-semibold text-foreground leading-snug mb-2">{idea.title}</div>
      <div className="flex items-center gap-1.5 flex-wrap mb-2">
        <PillarBadge pillar={idea.pillar} />
        <StatusBadge status={idea.status} />
        <span className="text-[10px] px-2 py-0.5 rounded-full border border-border bg-secondary text-muted-foreground font-bold">
          {idea.format}
        </span>
      </div>
      {idea.hook && <div className="text-[11px] text-muted-foreground italic leading-relaxed mb-2">{idea.hook}</div>}
      <div className="flex items-center justify-between mt-2">
        <ScoreMeter score={idea.priority_score} />
        {idea.publish_date && (
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
            <CalendarDays className="w-3 h-3" /> {formatDate(idea.publish_date)}
          </span>
        )}
      </div>
    </Card>
  )
}
