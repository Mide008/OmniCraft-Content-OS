import { Badge } from '@/components/ui/badge'
import type { Pillar, ContentStatus, IncomeRoute } from '@/types'
import { cn } from '@/lib/utils'

const PILLAR_STYLES: Record<Pillar, string> = {
  Authority: 'gold',
  'Behind-the-Build': 'blue',
  Perspective: 'purple',
  Proof: 'green',
}

const STATUS_COLORS: Record<ContentStatus, string> = {
  Idea: '#6b7280',
  Briefed: '#8888aa',
  Scripted: '#2979ff',
  'Asset Ready': '#00bcd4',
  'Filming/Designing': '#f5a623',
  Editing: '#a855f7',
  Scheduled: '#0d9488',
  Published: '#22c55e',
  Repurposed: '#16a34a',
  Analyzed: '#f97316',
}

export function PillarBadge({ pillar }: { pillar: Pillar }) {
  return <Badge variant={PILLAR_STYLES[pillar] as any}>{pillar}</Badge>
}

export function StatusBadge({ status }: { status: ContentStatus }) {
  const color = STATUS_COLORS[status]
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold"
      style={{ color, borderColor: `${color}4d`, background: `${color}1a` }}
    >
      {status}
    </span>
  )
}

export function IncomeRouteBadge({ route }: { route: IncomeRoute }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-gold-500/30 bg-gold-500/10 px-2.5 py-0.5 text-[10px] font-bold text-gold-500">
      💰 {route}
    </span>
  )
}

export function pillarColor(pillar: Pillar): string {
  const map: Record<Pillar, string> = {
    Authority: '#c9983a',
    'Behind-the-Build': '#5b9bff',
    Perspective: '#a87ff5',
    Proof: '#3fcf8e',
  }
  return map[pillar]
}

export function statusColor(status: ContentStatus): string {
  return STATUS_COLORS[status]
}
