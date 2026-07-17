'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MOBILE_NAV_ITEMS } from './nav-config'
import { cn } from '@/lib/utils'

export function MobileNav() {
  const pathname = usePathname()
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-t border-border flex pb-[env(safe-area-inset-bottom,0)]">
      {MOBILE_NAV_ITEMS.map((item) => {
        const active = pathname === item.href || pathname?.startsWith(item.href + '/')
        const Icon = item.icon
        return (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              'flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[9px] font-bold uppercase tracking-wide transition-colors',
              active ? 'text-gold-500' : 'text-muted-foreground'
            )}
          >
            <Icon className="w-[18px] h-[18px]" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
