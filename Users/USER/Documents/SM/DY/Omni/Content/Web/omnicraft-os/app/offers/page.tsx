'use client'
import { useEffect } from 'react'
import { AppShell } from '@/components/layout/app-shell'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useStore } from '@/lib/store'
import { OFFER_TYPE_LABELS } from '@/lib/seed-data'
import { Tag, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'

const SEED_OFFERS = [
  { title: 'Brand Identity Audit', type: 'paid_audit', who: 'Founders, SMEs, real estate companies', price: '£150', delivery: '3–5 business days', cta: 'Book a Brand Identity Audit — starts at £150.' },
  { title: 'Flyer / Campaign Audit', type: 'paid_audit', who: 'Business owners, real estate agencies', price: '£75', delivery: '2 business days', cta: 'Book a Flyer Audit — £75 per set.' },
  { title: 'Real Estate Marketing Audit', type: 'paid_audit', who: 'Real estate developers and agencies', price: '£200', delivery: '3–5 business days', cta: 'Book a Real Estate Marketing Audit — from £200.' },
  { title: 'Landing Page Audit', type: 'paid_audit', who: 'Founders, SaaS, service businesses', price: '£100', delivery: '2–3 business days', cta: 'Book a Landing Page Audit — £100.' },
  { title: 'UI/UX Audit', type: 'paid_audit', who: 'Startup founders, product teams', price: '£200', delivery: '3–5 business days', cta: 'Book a UI/UX Audit — from £200.' },
  { title: 'Logo Refinement', type: 'design_service', who: 'SMEs, founders, real estate companies', price: '£300', delivery: '5–7 business days', cta: 'Start a Logo Refinement — from £300.' },
  { title: 'Brand Identity System', type: 'design_service', who: 'New businesses, real estate developers', price: '£800', delivery: '10–14 business days', cta: 'Start a Brand Identity project — from £800.' },
  { title: 'Real Estate Campaign Design', type: 'design_service', who: 'Real estate developers and agencies', price: '£1,200', delivery: '10–21 business days', cta: 'Discuss your launch campaign — from £1,200.' },
  { title: 'Pitch Deck Design', type: 'design_service', who: 'Founders, startup teams, agencies', price: '£500', delivery: '7–10 business days', cta: 'Start a Pitch Deck project — from £500.' },
  { title: 'Vibe-Coded MVP Build', type: 'app_building', who: 'Non-technical founders', price: '£1,500', delivery: '14–28 business days', cta: 'Discuss your MVP — from £1,500.' },
  { title: 'AI Workflow Setup', type: 'ai_workflow', who: 'Creative studios, founders, marketing teams', price: '£400', delivery: '5–7 business days', cta: 'Set up your AI workflow — from £400.' },
  { title: 'Design Consultation Session', type: 'consulting', who: 'Founders, business owners, creative leads', price: '£150', delivery: '90 minutes', cta: 'Book a Design Consultation — £150 / 90 min.' },
  { title: 'Monthly Creative Retainer', type: 'retainer', who: 'SMEs, real estate companies, startups', price: '£1,000/mo', delivery: 'Monthly', cta: 'Discuss a monthly retainer — from £1,000/month.' },
]

export default function OffersPage() {
  const router = useRouter()
  return (
    <AppShell title="Offer Bank">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2"><Tag className="w-5 h-5 text-gold-500" /> Offer Bank</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Services you can attach to content — ready to promote.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SEED_OFFERS.map((o) => (
          <Card key={o.title} className="p-4 flex flex-col">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="text-sm font-bold text-foreground leading-snug">{o.title}</div>
              <Badge variant="gold">{OFFER_TYPE_LABELS[o.type]}</Badge>
            </div>
            <div className="text-[11px] text-muted-foreground mb-1"><span className="font-semibold text-foreground">For:</span> {o.who}</div>
            <div className="flex items-center justify-between mb-3 mt-2">
              <span className="text-lg font-extrabold text-gold-500 font-mono">{o.price}</span>
              <span className="text-[10px] text-muted-foreground">{o.delivery}</span>
            </div>
            <div className="text-[11px] italic text-muted-foreground border-l-2 border-gold-500/30 pl-2.5 mb-3 flex-1">{o.cta}</div>
            <Button size="sm" variant="primary" onClick={() => router.push(`/what-to-post?offer=${encodeURIComponent(o.title)}`)}>
              <Sparkles className="w-3.5 h-3.5" /> Generate Promotion Content
            </Button>
          </Card>
        ))}
      </div>
    </AppShell>
  )
}
