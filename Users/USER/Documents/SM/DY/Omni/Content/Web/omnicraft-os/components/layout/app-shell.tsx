'use client'
import { Sidebar } from './sidebar'
import { MobileNav } from './mobile-nav'
import { MobileHeader } from './mobile-header'
import { TooltipProvider } from '@/components/ui/tooltip'

export function AppShell({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <MobileHeader title={title} />
          <main className="flex-1 px-4 sm:px-6 py-5 pb-24 lg:pb-8 max-w-[1400px] w-full mx-auto animate-fade-in">
            {children}
          </main>
        </div>
        <MobileNav />
      </div>
    </TooltipProvider>
  )
}
