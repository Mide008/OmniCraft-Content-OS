'use client'
import { useState, useEffect } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { useStore } from '@/lib/store'
import { useTheme } from '@/components/shared/theme-provider'
import { Settings, Download, Upload, RotateCcw, Sun, Moon } from 'lucide-react'
import { toast } from 'sonner'
import type { AIProvider } from '@/types'

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const exportData = useStore((s) => s.exportData)
  const importData = useStore((s) => s.importData)
  const resetToSeed = useStore((s) => s.resetToSeed)
  const ideas = useStore((s) => s.ideas)

  const [providerStatus, setProviderStatus] = useState<Record<AIProvider, string> | null>(null)

  useEffect(() => {
    fetch('/api/provider-status').then((r) => r.json()).then(setProviderStatus).catch(() => {})
  }, [])

  function handleExport() {
    const data = exportData()
    const blob = new Blob([data], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `omnicraft-os-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    toast.success('Exported.')
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string)
        importData(data)
        toast.success('Imported successfully.')
      } catch { toast.error('Invalid backup file.') }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  function handleReset() {
    if (confirm(`Reset all data to the ${0} seed ideas? This cannot be undone.`)) {
      resetToSeed()
      toast.success('Reset complete.')
    }
  }

  return (
    <AppShell title="Settings">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><Settings className="w-5 h-5 text-gold-500" /> Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Profile, providers, backup, and preferences.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Profile</div>
          <div className="flex flex-col gap-2 text-xs">
            <Row label="Name" value="Olumide Sajowa" />
            <Row label="Title" value="Design Engineer · Brand to Backend" />
            <Row label="Location" value="Lagos, Nigeria" />
            <Row label="Relocation Targets" value="UK, UAE, Netherlands, Canada" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Theme</div>
          <div className="flex gap-2">
            <Button variant={theme === 'dark' ? 'primary' : 'outline'} onClick={() => setTheme('dark')}><Moon className="w-4 h-4" /> Dark</Button>
            <Button variant={theme === 'light' ? 'primary' : 'outline'} onClick={() => setTheme('light')}><Sun className="w-4 h-4" /> Light</Button>
          </div>
        </Card>

        <Card className="p-4 lg:col-span-2">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">AI Provider Status</div>
          <div className="grid sm:grid-cols-3 gap-2">
            {(['gemini', 'groq', 'openrouter', 'openai', 'anthropic', 'local'] as AIProvider[]).map((p) => {
              const status = providerStatus?.[p] || (p === 'local' ? 'local' : 'checking…')
              return (
                <div key={p} className="flex items-center justify-between p-2.5 rounded-lg bg-secondary/50">
                  <span className="text-xs font-semibold capitalize">{p}</span>
                  <Badge variant={status === 'connected' ? 'green' : status === 'local' ? 'gold' : 'outline'}>
                    {status === 'connected' ? 'Connected' : status === 'local' ? 'Always available' : 'Missing key'}
                  </Badge>
                </div>
              )
            })}
          </div>
          <p className="text-[11px] text-muted-foreground mt-3">The app always works via the local fallback generator, even with zero API keys configured. Add keys in <code className="text-gold-500">.env.local</code> to enable AI providers — Gemini and Groq have generous free tiers.</p>
        </Card>

        <Card className="p-4 lg:col-span-2">
          <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-3">Backup & Data</div>
          <p className="text-[11px] text-muted-foreground mb-3">{ideas.length} ideas stored locally in this browser. Export regularly.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" onClick={handleExport}><Download className="w-4 h-4" /> Export JSON Backup</Button>
            <Button variant="outline" asChild>
              <label className="cursor-pointer">
                <Upload className="w-4 h-4" /> Import Backup
                <input type="file" accept="application/json" className="hidden" onChange={handleImport} />
              </label>
            </Button>
            <Button variant="destructive" onClick={handleReset}><RotateCcw className="w-4 h-4" /> Reset to Seed Data</Button>
          </div>
        </Card>
      </div>
    </AppShell>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  )
}
