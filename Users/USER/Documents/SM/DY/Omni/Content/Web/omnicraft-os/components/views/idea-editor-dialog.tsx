'use client'
import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { useStore } from '@/lib/store'
import { PILLARS, PLATFORMS, CONTENT_FORMATS, INCOME_ROUTES } from '@/lib/seed-data'
import type { ContentIdea, ContentStatus } from '@/types'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { Trash2, FileEdit } from 'lucide-react'

const STAGES: ContentStatus[] = ['Idea', 'Briefed', 'Scripted', 'Asset Ready', 'Filming/Designing', 'Editing', 'Scheduled', 'Published', 'Repurposed', 'Analyzed']

export function IdeaEditorDialog({
  open, onOpenChange, ideaId,
}: { open: boolean; onOpenChange: (v: boolean) => void; ideaId: string | null }) {
  const ideas = useStore((s) => s.ideas)
  const addIdea = useStore((s) => s.addIdea)
  const updateIdea = useStore((s) => s.updateIdea)
  const deleteIdea = useStore((s) => s.deleteIdea)
  const router = useRouter()

  const existing = ideaId ? ideas.find((i) => i.id === ideaId) : null
  const [form, setForm] = useState<Partial<ContentIdea>>({})

  useEffect(() => {
    if (existing) setForm(existing)
    else setForm({ title: '', pillar: 'Authority', platform: 'LinkedIn', format: 'LinkedIn Post', income_route: 'Portfolio Authority', priority_score: 18, status: 'Idea', hook: '', core_point: '', personal_angle: '', soft_cta: '', direct_cta: '', notes: '' })
  }, [existing, open])

  function set<K extends keyof ContentIdea>(key: K, val: ContentIdea[K]) {
    setForm((f) => ({ ...f, [key]: val }))
  }

  function handleSave() {
    if (!form.title?.trim()) { toast.error('Title is required.'); return }
    if (existing) { updateIdea(existing.id, form); toast.success('Idea updated.') }
    else { addIdea(form); toast.success('Idea created.') }
    onOpenChange(false)
  }

  function handleDelete() {
    if (existing && confirm('Delete this idea?')) { deleteIdea(existing.id); onOpenChange(false); toast.success('Deleted.') }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{existing ? 'Edit Idea' : 'New Content Idea'}</DialogTitle>
        </DialogHeader>

        <div className="p-5 flex flex-col gap-4">
          <Field label="Title">
            <Input value={form.title || ''} onChange={(e) => set('title', e.target.value)} placeholder="A flyer is not a dumping ground" />
          </Field>

          {existing && (
            <Field label="Status">
              <div className="flex flex-wrap gap-1.5">
                {STAGES.map((s) => (
                  <button
                    key={s}
                    onClick={() => set('status', s)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${form.status === s ? 'bg-gold-500 text-[#0a0a0a] border-gold-500' : 'border-border text-muted-foreground'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Field>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Field label="Pillar">
              <Select value={form.pillar} onValueChange={(v: any) => set('pillar', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{PILLARS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Platform">
              <Select value={form.platform} onValueChange={(v: any) => set('platform', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{PLATFORMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Format">
              <Select value={form.format} onValueChange={(v: any) => set('format', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{CONTENT_FORMATS.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field label="Income Route">
              <Select value={form.income_route} onValueChange={(v: any) => set('income_route', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{INCOME_ROUTES.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Priority Score (1–30)">
              <Input type="number" min={1} max={30} value={form.priority_score ?? 18} onChange={(e) => set('priority_score', Number(e.target.value))} />
            </Field>
            <Field label="Publish Date">
              <Input type="date" value={form.publish_date || ''} onChange={(e) => set('publish_date', e.target.value)} />
            </Field>
          </div>

          <Field label="Hook"><Textarea value={form.hook || ''} onChange={(e) => set('hook', e.target.value)} rows={2} /></Field>
          <Field label="Core Point"><Textarea value={form.core_point || ''} onChange={(e) => set('core_point', e.target.value)} rows={2} /></Field>
          <Field label="Personal Angle"><Textarea value={form.personal_angle || ''} onChange={(e) => set('personal_angle', e.target.value)} rows={2} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Soft CTA"><Textarea value={form.soft_cta || ''} onChange={(e) => set('soft_cta', e.target.value)} rows={2} /></Field>
            <Field label="Direct CTA"><Textarea value={form.direct_cta || ''} onChange={(e) => set('direct_cta', e.target.value)} rows={2} /></Field>
          </div>
          <Field label="Notes / Full Content"><Textarea value={form.notes || ''} onChange={(e) => set('notes', e.target.value)} rows={4} /></Field>
        </div>

        <DialogFooter>
          {existing && <Button variant="destructive" size="sm" onClick={handleDelete}><Trash2 className="w-3.5 h-3.5" /> Delete</Button>}
          {existing && (
            <Button variant="outline" size="sm" onClick={() => { onOpenChange(false); router.push(`/scripts?idea=${existing.id}`) }}>
              <FileEdit className="w-3.5 h-3.5" /> Script Studio
            </Button>
          )}
          <Button variant="primary" onClick={handleSave} className="ml-auto">Save</Button>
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
