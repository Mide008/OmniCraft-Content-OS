'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Sun, Moon } from 'lucide-react'
import { NAV_ITEMS } from './nav-config'
import { useTheme } from '@/components/shared/theme-provider'
import { cn } from '@/lib/utils'
import { useStore } from '@/lib/store'

export function Sidebar() {
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()
  const ideas = useStore((s) => s.ideas)

  const scriptedCount = ideas.filter((i) => i.status !== 'Idea').length
  const publishedCount = ideas.filter((i) => i.status === 'Published' || i.status === 'Repurposed' || i.status === 'Analyzed').length

  return (
    <aside className="hidden lg:flex w-[240px] flex-shrink-0 flex-col border-r border-border bg-card/40 h-screen sticky top-0">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="relative w-8 h-8 flex-shrink-0">
            <Image
              src={theme === 'dark' ? '/logo-dark.png' : '/logo-light.png'}
              alt="OS"
              fill
              className="object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
          </div>
          <div className="min-w-0">
            <div className="text-[13px] font-bold text-foreground leading-tight truncate">Olumide Sajowa</div>
            <div className="text-[9px] text-muted-foreground uppercase tracking-wider">Income Content Command Center</div>
          </div>
          <button
            onClick={toggleTheme}
            className="ml-auto flex-shrink-0 w-7 h-7 rounded-lg border border-border bg-secondary/60 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-thin p-2">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(item.href + '/')
          const Icon = item.icon
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium transition-all mb-0.5 border border-transparent',
                active
                  ? 'bg-gradient-to-br from-gold-500/18 to-gold-300/8 text-gold-500 border-gold-500/25'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                (item as any).highlight && !active && 'text-gold-500/90'
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-border flex items-center">
        <div className="flex-1 text-center">
          <div className="text-base font-extrabold text-gold-500 font-mono leading-none">{ideas.length}</div>
          <div className="text-[9px] text-muted-foreground uppercase tracking-wide mt-0.5">Ideas</div>
        </div>
        <div className="w-px h-7 bg-border" />
        <div className="flex-1 text-center">
          <div className="text-base font-extrabold text-gold-500 font-mono leading-none">{scriptedCount}</div>
          <div className="text-[9px] text-muted-foreground uppercase tracking-wide mt-0.5">In Motion</div>
        </div>
        <div className="w-px h-7 bg-border" />
        <div className="flex-1 text-center">
          <div className="text-base font-extrabold text-gold-500 font-mono leading-none">{publishedCount}</div>
          <div className="text-[9px] text-muted-foreground uppercase tracking-wide mt-0.5">Published</div>
        </div>
      </div>
    </aside>
  )
}
