'use client'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from './nav-config'
import { useTheme } from '@/components/shared/theme-provider'
import { cn } from '@/lib/utils'

export function MobileHeader({ title }: { title: string }) {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()

  return (
    <>
      <header className="lg:hidden sticky top-0 z-30 flex items-center gap-3 px-4 h-12 border-b border-border bg-card/90 backdrop-blur-md">
        <button onClick={() => setOpen(true)} className="text-foreground" aria-label="Open menu">
          <Menu className="w-5 h-5" />
        </button>
        <span className="text-sm font-bold text-foreground truncate flex-1">{title}</span>
        <button onClick={toggleTheme} className="text-muted-foreground" aria-label="Toggle theme">
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)}>
          <div
            className="absolute left-0 top-0 bottom-0 w-[78%] max-w-[300px] bg-card border-r border-border p-3 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 p-2 mb-2">
              <div className="relative w-7 h-7 flex-shrink-0">
                <Image src={theme === 'dark' ? '/logo-dark.png' : '/logo-light.png'} alt="OS" fill className="object-contain" />
              </div>
              <span className="text-xs font-bold">Olumide Sajowa</span>
              <button onClick={() => setOpen(false)} className="ml-auto text-muted-foreground"><X className="w-4 h-4" /></button>
            </div>
            <nav className="flex-1 overflow-y-auto scrollbar-thin">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href || pathname?.startsWith(item.href + '/')
                const Icon = item.icon
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium mb-0.5',
                      active ? 'bg-gold-500/15 text-gold-500' : 'text-muted-foreground hover:bg-secondary'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
