import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ContentIdea, Asset, Offer, Analytics, TrendItem, WeeklyPlan, AIProvider } from '@/types'
import { SEED_IDEAS } from './seed-data'
import { generateId } from './utils'

function buildSeedContentIdeas(): ContentIdea[] {
  return SEED_IDEAS.map((s, i) => ({
    id: `idea_${String(i + 1).padStart(3, '0')}`,
    user_id: 'local',
    title: s.title,
    pillar: s.pillar,
    category: s.category,
    source_type: 'no-asset' as const,
    input_text: s.title,
    platform: s.platform,
    format: s.format,
    intent: s.intent,
    income_route: s.incomeRoute,
    audience: 'Founders, designers, real estate companies, international clients',
    priority_score: s.score,
    income_distance_score: 5,
    global_client_score: 6,
    relocation_score: 5,
    hook: '',
    core_point: '',
    personal_angle: '',
    soft_cta: '',
    direct_cta: '',
    status: 'Idea' as const,
    publish_date: undefined,
    notes: '',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }))
}

interface StoreState {
  ideas: ContentIdea[]
  assets: Asset[]
  offers: Offer[]
  analytics: Analytics[]
  trends: TrendItem[]
  weeklyPlans: WeeklyPlan[]
  activeProvider: AIProvider
  selectedIdeaId: string | null

  addIdea: (idea: Partial<ContentIdea>) => ContentIdea
  updateIdea: (id: string, patch: Partial<ContentIdea>) => void
  deleteIdea: (id: string) => void
  setSelectedIdea: (id: string | null) => void

  addAsset: (asset: Partial<Asset>) => Asset
  updateAsset: (id: string, patch: Partial<Asset>) => void
  deleteAsset: (id: string) => void

  addOffer: (offer: Partial<Offer>) => Offer
  updateOffer: (id: string, patch: Partial<Offer>) => void
  deleteOffer: (id: string) => void

  addAnalytics: (a: Partial<Analytics>) => Analytics
  updateAnalytics: (id: string, patch: Partial<Analytics>) => void

  addTrend: (t: Partial<TrendItem>) => TrendItem
  deleteTrend: (id: string) => void

  saveWeeklyPlan: (plan: Partial<WeeklyPlan>) => WeeklyPlan

  setProvider: (p: AIProvider) => void
  resetToSeed: () => void
  importData: (data: Partial<StoreState>) => void
  exportData: () => string
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      ideas: buildSeedContentIdeas(),
      assets: [],
      offers: [],
      analytics: [],
      trends: [],
      weeklyPlans: [],
      activeProvider: 'local',
      selectedIdeaId: null,

      addIdea: (idea) => {
        const newIdea: ContentIdea = {
          id: generateId(),
          user_id: 'local',
          title: '',
          pillar: 'Authority',
          category: '',
          source_type: 'no-asset',
          input_text: '',
          platform: 'LinkedIn',
          format: 'LinkedIn Post',
          intent: 'build-authority',
          income_route: 'Portfolio Authority',
          audience: 'Founders, designers, creative leaders',
          priority_score: 18,
          income_distance_score: 5,
          global_client_score: 5,
          relocation_score: 5,
          hook: '',
          core_point: '',
          personal_angle: '',
          soft_cta: '',
          direct_cta: '',
          status: 'Idea',
          notes: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...idea,
        }
        set((s) => ({ ideas: [newIdea, ...s.ideas] }))
        return newIdea
      },
      updateIdea: (id, patch) =>
        set((s) => ({
          ideas: s.ideas.map((i) => (i.id === id ? { ...i, ...patch, updated_at: new Date().toISOString() } : i)),
        })),
      deleteIdea: (id) => set((s) => ({ ideas: s.ideas.filter((i) => i.id !== id) })),
      setSelectedIdea: (id) => set({ selectedIdeaId: id }),

      addAsset: (asset) => {
        const newAsset: Asset = {
          id: generateId(),
          user_id: 'local',
          title: '',
          asset_type: 'other',
          category: '',
          description: '',
          is_client_work: false,
          can_show_publicly: true,
          tags: [],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...asset,
        }
        set((s) => ({ assets: [newAsset, ...s.assets] }))
        return newAsset
      },
      updateAsset: (id, patch) =>
        set((s) => ({ assets: s.assets.map((a) => (a.id === id ? { ...a, ...patch, updated_at: new Date().toISOString() } : a)) })),
      deleteAsset: (id) => set((s) => ({ assets: s.assets.filter((a) => a.id !== id) })),

      addOffer: (offer) => {
        const newOffer: Offer = {
          id: generateId(),
          user_id: 'local',
          title: '',
          offer_type: 'design_service',
          description: '',
          who_it_helps: '',
          problem_solved: '',
          deliverables: [],
          target_client: '',
          starting_price: 0,
          currency: 'GBP',
          delivery_time: '',
          proof_needed: [],
          related_categories: [],
          content_angles: [],
          soft_cta: '',
          direct_cta: '',
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...offer,
        }
        set((s) => ({ offers: [newOffer, ...s.offers] }))
        return newOffer
      },
      updateOffer: (id, patch) =>
        set((s) => ({ offers: s.offers.map((o) => (o.id === id ? { ...o, ...patch, updated_at: new Date().toISOString() } : o)) })),
      deleteOffer: (id) => set((s) => ({ offers: s.offers.filter((o) => o.id !== id) })),

      addAnalytics: (a) => {
        const newA: Analytics = {
          id: generateId(),
          user_id: 'local',
          content_idea_id: '',
          platform: 'LinkedIn',
          posted_at: new Date().toISOString(),
          impressions: 0,
          likes: 0,
          comments: 0,
          saves: 0,
          shares: 0,
          follows: 0,
          profile_visits: 0,
          dms: 0,
          leads: 0,
          inquiries: 0,
          revenue_generated: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...a,
        }
        set((s) => ({ analytics: [newA, ...s.analytics] }))
        return newA
      },
      updateAnalytics: (id, patch) =>
        set((s) => ({ analytics: s.analytics.map((a) => (a.id === id ? { ...a, ...patch, updated_at: new Date().toISOString() } : a)) })),

      addTrend: (t) => {
        const newT: TrendItem = {
          id: generateId(),
          user_id: 'local',
          source: '',
          title: '',
          summary: '',
          relevance_score: 5,
          content_angle: '',
          created_at: new Date().toISOString(),
          ...t,
        }
        set((s) => ({ trends: [newT, ...s.trends] }))
        return newT
      },
      deleteTrend: (id) => set((s) => ({ trends: s.trends.filter((t) => t.id !== id) })),

      saveWeeklyPlan: (plan) => {
        const newPlan: WeeklyPlan = {
          id: generateId(),
          user_id: 'local',
          week_start: new Date().toISOString().slice(0, 10),
          goal: '',
          planned_posts: [],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...plan,
        }
        set((s) => ({ weeklyPlans: [newPlan, ...s.weeklyPlans.filter((p) => p.week_start !== newPlan.week_start)] }))
        return newPlan
      },

      setProvider: (p) => set({ activeProvider: p }),

      resetToSeed: () =>
        set({
          ideas: buildSeedContentIdeas(),
          assets: [],
          offers: [],
          analytics: [],
          trends: [],
          weeklyPlans: [],
        }),

      importData: (data) => set((s) => ({ ...s, ...data })),

      exportData: () => {
        const s = get()
        return JSON.stringify(
          { ideas: s.ideas, assets: s.assets, offers: s.offers, analytics: s.analytics, trends: s.trends, weeklyPlans: s.weeklyPlans },
          null,
          2
        )
      },
    }),
    { name: 'omnicraft-os-storage' }
  )
)
