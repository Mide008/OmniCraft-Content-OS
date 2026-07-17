'use client'
import { useState } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { useStore } from '@/lib/store'
import { WORK_TYPES } from '@/lib/seed-data'
import { EmptyState } from '@/components/shared/empty-state'
import { FolderOpen, Plus, Sparkles, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import type { AssetType } from '@/types'

export default function AssetsPage() {
  const assets = useStore((s) => s.assets)
  const addAsset = useStore((s) => s.addAsset)
  const deleteAsset = useStore((s) => s.deleteAsset)
  const router = useRouter()
  const [open, setOpen] = useState(false)

  return (
    <AppShell title="Asset Library">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><FolderOpen className="w-5 h-5 text-gold-500" /> Asset Library</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{assets.length} work items registered</p>
        </div>
        <Button variant="primary" onClick={() => setOpen(true)}><Plus className="w-4 h-4" /> Add Work</Button>
      </div>

      {assets.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title="No work added yet"
          description="Add a dashboard, hero section, flyer, logo, or any UI you've built. Generate content from it instantly."
          action={<Button variant="primary" onClick={() => setOpen(true)}><Plus className="w-4 h-4" /> Add Your First Work</Button>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {assets.map((a) => {
            const wt = WORK_TYPES.find((w) => w.id === a.asset_type) || WORK_TYPES[0]
            return (
              <Card key={a.id} className="overflow-hidden">
                <div className="h-32 bg-secondary flex items-center justify-center text-4xl relative border-b border-border">
                  {wt.icon}
                  <span className="absolute bottom-2 left-2 text-[9px] font-bold uppercase tracking-wide bg-card border border-border px-2 py-0.5 rounded-full text-muted-foreground">{wt.label}</span>
                  {a.is_client_work && <Badge variant="gold" className="absolute top-2 right-2">Client</Badge>}
                </div>
                <div className="p-3.5">
                  <div className="text-xs font-bold text-foreground mb-1.5 line-clamp-2">{a.title}</div>
                  <div className="flex gap-1 flex-wrap mb-2">
                    {a.tags.slice(0, 3).map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 mb-3">{a.description}</p>
                  <div className="flex gap-1.5">
                    <Button size="sm" variant="primary" className="flex-1" onClick={() => router.push(`/what-to-post?asset=${a.id}`)}>
                      <Sparkles className="w-3.5 h-3.5" /> Generate
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => { deleteAsset(a.id); toast.success('Removed.') }}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <AddAssetDialog open={open} onOpenChange={setOpen} />
    </AppShell>
  )
}

function AddAssetDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const addAsset = useStore((s) => s.addAsset)
  const [title, setTitle] = useState('')
  const [type, setType] = useState<AssetType>('dashboard')
  const [description, setDescription] = useState('')
  const [isClient, setIsClient] = useState(false)
  const [clientName, setClientName] = useState('')

  function save() {
    if (!title.trim() || !description.trim()) { toast.error('Title and description are required.'); return }
    addAsset({
      title, asset_type: type, description,
      is_client_work: isClient, client_name: isClient ? clientName : undefined,
      can_show_publicly: true, tags: [type],
    })
    toast.success('Work added to library.')
    onOpenChange(false)
    setTitle(''); setDescription(''); setIsClient(false); setClientName('')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>Add Work to Library</DialogTitle></DialogHeader>
        <div className="p-5 flex flex-col gap-4">
          <Field label="Work Title">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Dark analytics dashboard for fintech client" />
          </Field>
          <Field label="Work Type">
            <Select value={type} onValueChange={(v: any) => setType(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>{WORK_TYPES.map((w) => <SelectItem key={w.id} value={w.id}>{w.icon} {w.label}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <Field label="Description — what it does, who it's for, what problem it solves">
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
          </Field>
          <Field label="Is this client work?">
            <div className="flex gap-2">
              <Button size="sm" variant={!isClient ? 'primary' : 'outline'} onClick={() => setIsClient(false)}>Personal / Concept</Button>
              <Button size="sm" variant={isClient ? 'primary' : 'outline'} onClick={() => setIsClient(true)}>Client Project</Button>
            </div>
          </Field>
          {isClient && (
            <Field label="Client Name (optional, internal only)">
              <Input value={clientName} onChange={(e) => setClientName(e.target.value)} />
            </Field>
          )}
        </div>
        <DialogFooter>
          <Button variant="primary" onClick={save} className="ml-auto">Add Work</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{label}</label>
      {children}
    </div>
  )
}
