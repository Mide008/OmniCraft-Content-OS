import { SimpleTooltip } from '@/components/ui/tooltip'

export function ScoreMeter({ score, max = 30, label = 'Priority' }: { score: number; max?: number; label?: string }) {
  const pct = Math.min(100, (score / max) * 100)
  return (
    <SimpleTooltip label={`${label} score: ${score}/${max}`}>
      <div className="flex items-center gap-1.5 cursor-default">
        <div className="w-10 h-1.5 rounded-full bg-secondary overflow-hidden">
          <div className="h-full rounded-full gold-gradient transition-all" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">{score}</span>
      </div>
    </SimpleTooltip>
  )
}

export function IncomeDistanceMeter({ score }: { score: number }) {
  // Lower score = closer to money (1 = very close, 10 = far)
  const closeness = 10 - score
  const color = closeness >= 7 ? '#22c55e' : closeness >= 4 ? '#f5a623' : '#6b7280'
  return (
    <SimpleTooltip label={`Income distance: ${score}/10 (lower = closer to money)`}>
      <div className="flex items-center gap-1 cursor-default">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: i < Math.round((closeness / 10) * 5) ? color : 'hsl(var(--muted))' }}
          />
        ))}
      </div>
    </SimpleTooltip>
  )
}
