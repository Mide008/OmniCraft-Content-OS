import { LucideIcon } from 'lucide-react'

export function EmptyState({
  icon: Icon, title, description, action,
}: { icon: LucideIcon; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-2xl border border-dashed border-border bg-card/30">
      <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-3">
        <Icon className="w-5 h-5 text-muted-foreground" />
      </div>
      <div className="text-sm font-bold text-foreground mb-1">{title}</div>
      <div className="text-xs text-muted-foreground max-w-[320px] mb-4">{description}</div>
      {action}
    </div>
  )
}
