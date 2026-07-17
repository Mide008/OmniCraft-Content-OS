// ─── Core Enums ──────────────────────────────────────────────
export type Pillar = 'Authority' | 'Behind-the-Build' | 'Perspective' | 'Proof'
export type Platform = 'LinkedIn' | 'X' | 'Instagram' | 'TikTok' | 'YouTube Shorts' | 'Threads' | 'Facebook' | 'Newsletter' | 'Portfolio' | 'Multi-platform'
export type ContentFormat = 'LinkedIn Post' | 'X Thread' | 'Instagram Carousel' | 'Instagram Caption' | 'Short Video Script' | 'Long Video Outline' | 'Case Study' | 'Portfolio Story' | 'Newsletter' | 'Quote Post' | 'Cold DM' | 'Offer Post' | 'Opinion Post' | 'Behind-the-Build' | 'Asset Breakdown' | 'Before/After'
export type ContentStatus = 'Idea' | 'Briefed' | 'Scripted' | 'Asset Ready' | 'Filming/Designing' | 'Editing' | 'Scheduled' | 'Published' | 'Repurposed' | 'Analyzed'
export type IncomeRoute = 'Foreign Client Lead' | 'Paid Audit' | 'Design Service' | 'Vibe Coding / App' | 'AI Workflow Setup' | 'Digital Product' | 'Consulting' | 'Platform Monetization' | 'Career/Relocation' | 'Portfolio Authority' | 'Retainer'
export type CTATone = 'None' | 'Conversation' | 'Soft Lead' | 'Direct Offer' | 'International Client' | 'Recruiter/Relocation' | 'Digital Product' | 'Platform Growth'
export type ContentTone = 'Senior International Designer' | 'Bold Nigerian Creative' | 'Calm LinkedIn Thought Leader' | 'X/Twitter Sharp Opinion' | 'Friendly Educational' | 'Premium Brand Strategist' | 'Relocation/Career' | 'Soft Sales' | 'Direct Sales' | 'Human Rewrite'
export type AssetType = 'flyer' | 'logo' | 'brand-mockup' | 'billboard' | 'social-design' | 'brochure' | 'pitch-deck' | 'ui-screen' | 'dashboard' | 'hero-section' | 'navbar' | 'landing-page' | 'mobile-app' | '3d-render' | 'animation' | 'prd-document' | 'screenshot' | 'other'
export type OfferType = 'paid_audit' | 'design_service' | 'consulting' | 'digital_product' | 'retainer' | 'career_positioning' | 'platform_monetization' | 'app_building' | 'ai_workflow'
export type AIProvider = 'gemini' | 'groq' | 'openrouter' | 'openai' | 'anthropic' | 'local'
export type CreationMode = 'no-asset' | 'existing-asset' | 'uploaded-asset' | 'trend' | 'past-performance' | 'income-goal'
export type Intent = 'get-attention' | 'build-authority' | 'attract-foreign-clients' | 'sell-paid-audit' | 'sell-design-service' | 'sell-app-service' | 'platform-monetization' | 'international-visibility' | 'relocation-career' | 'test-digital-product' | 'build-proof'

// ─── Database Types ───────────────────────────────────────────
export interface Profile {
  id: string
  user_id: string
  full_name: string
  professional_title: string
  location: string
  relocation_targets: string[]
  bio: string
  positioning_statement: string
  experience_summary: string
  voice_style: string
  preferred_platforms: Platform[]
  income_goals: string
  created_at: string
  updated_at: string
}

export interface ContentIdea {
  id: string
  user_id: string
  title: string
  pillar: Pillar
  category: string
  source_type: CreationMode
  asset_id?: string
  input_text: string
  platform: Platform
  format: ContentFormat
  intent: Intent
  income_route: IncomeRoute
  audience: string
  priority_score: number
  income_distance_score: number
  global_client_score: number
  relocation_score: number
  hook: string
  core_point: string
  personal_angle: string
  soft_cta: string
  direct_cta: string
  status: ContentStatus
  publish_date?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface GeneratedOutput {
  id: string
  user_id: string
  content_idea_id: string
  provider: AIProvider
  output_type: OutputType
  platform: Platform
  tone: ContentTone
  prompt_used: string
  generated_text: string
  created_at: string
  updated_at: string
}

export type OutputType =
  | 'linkedin_post' | 'x_thread' | 'instagram_caption' | 'carousel_copy'
  | 'short_video_script' | 'long_video_script' | 'production_plan'
  | 'repurpose_plan' | 'money_path' | 'cold_dm' | 'offer_copy'
  | 'portfolio_case_study' | 'recruiter_positioning' | 'newsletter' | 'quote_graphic'

export interface Asset {
  id: string
  user_id: string
  title: string
  asset_type: AssetType
  category: string
  description: string
  file_url?: string
  storage_path?: string
  is_client_work: boolean
  client_name?: string
  project_context?: string
  can_show_publicly: boolean
  tags: string[]
  created_at: string
  updated_at: string
}

export interface Offer {
  id: string
  user_id: string
  title: string
  offer_type: OfferType
  description: string
  who_it_helps: string
  problem_solved: string
  deliverables: string[]
  target_client: string
  starting_price: number
  currency: string
  delivery_time: string
  proof_needed: string[]
  related_categories: string[]
  content_angles: string[]
  soft_cta: string
  direct_cta: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface WeeklyPlan {
  id: string
  user_id: string
  week_start: string
  goal: string
  planned_posts: PlannedPost[]
  created_at: string
  updated_at: string
}

export interface PlannedPost {
  day: string
  content_idea_id?: string
  title: string
  platform: Platform
  format: ContentFormat
  intent: Intent
  income_route: IncomeRoute
  pillar: Pillar
  status: ContentStatus
  publish_date: string
  notes?: string
}

export interface Analytics {
  id: string
  user_id: string
  content_idea_id: string
  platform: Platform
  post_url?: string
  posted_at: string
  impressions: number
  likes: number
  comments: number
  saves: number
  shares: number
  follows: number
  profile_visits: number
  dms: number
  leads: number
  inquiries: number
  revenue_generated: number
  notes?: string
  best_hook?: string
  what_worked?: string
  what_to_repeat?: string
  created_at: string
  updated_at: string
}

export interface TrendItem {
  id: string
  user_id: string
  source: string
  title: string
  url?: string
  summary: string
  relevance_score: number
  content_angle: string
  created_at: string
}

// ─── AI Generation Types ──────────────────────────────────────
export interface GenerateRequest {
  mode: CreationMode
  timeframe: 'today' | 'tomorrow' | 'this-week' | 'this-month'
  platform: Platform
  contentType: ContentFormat
  intent: Intent
  incomeRoute: IncomeRoute
  topic: string
  tone: ContentTone
  ctaTone: CTATone
  outputType: OutputType
  provider?: AIProvider
  assetContext?: string
  trendContext?: string
  existingIdea?: Partial<ContentIdea>
}

export interface GenerateResponse {
  strategy: string
  platformRecommendation: string
  whyThisCanMoveCloserToMoney: string
  incomeRoute: IncomeRoute
  globalClientAngle: string
  relocationCareerAngle: string
  fullContent: string
  alternateHooks: string[]
  softCTA: string
  directCTA: string
  visualDirection: string
  productionNotes: string
  carouselSlides: CarouselSlide[]
  xThread: string[]
  shortVideoScript: string
  repurposePlan: RepurposeItem[]
  followUpIdeas: string[]
  suggestedOffer: string
  difficulty: 'Low' | 'Medium' | 'High'
  incomeDistanceScore: number
  provider: AIProvider
}

export interface CarouselSlide {
  slideNumber: number
  headline: string
  body: string
}

export interface RepurposeItem {
  format: ContentFormat
  platform: Platform
  angle: string
}

// ─── UI State Types ───────────────────────────────────────────
export interface AppState {
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  activeProvider: AIProvider
}

export interface ToastMessage {
  id: string
  title: string
  description?: string
  variant?: 'default' | 'destructive' | 'success'
}
