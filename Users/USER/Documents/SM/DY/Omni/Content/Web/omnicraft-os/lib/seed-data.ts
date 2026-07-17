import type { Pillar, Platform, ContentFormat, Intent, IncomeRoute } from '@/types'

export const PILLARS: Pillar[] = ['Authority', 'Behind-the-Build', 'Perspective', 'Proof']

export const PLATFORMS: Platform[] = [
  'LinkedIn', 'X', 'Instagram', 'TikTok', 'YouTube Shorts', 'Threads', 'Facebook', 'Newsletter', 'Portfolio', 'Multi-platform',
]

export const CONTENT_FORMATS: ContentFormat[] = [
  'LinkedIn Post', 'X Thread', 'Instagram Carousel', 'Instagram Caption', 'Short Video Script',
  'Long Video Outline', 'Case Study', 'Portfolio Story', 'Newsletter', 'Quote Post',
  'Cold DM', 'Offer Post', 'Opinion Post', 'Behind-the-Build', 'Asset Breakdown', 'Before/After',
]

export const INCOME_ROUTES: IncomeRoute[] = [
  'Foreign Client Lead', 'Paid Audit', 'Design Service', 'Vibe Coding / App', 'AI Workflow Setup',
  'Digital Product', 'Consulting', 'Platform Monetization', 'Career/Relocation', 'Portfolio Authority', 'Retainer',
]

export const INTENTS: { id: Intent; label: string }[] = [
  { id: 'get-attention', label: 'Get attention' },
  { id: 'build-authority', label: 'Build authority' },
  { id: 'attract-foreign-clients', label: 'Attract foreign clients' },
  { id: 'sell-paid-audit', label: 'Sell paid audit' },
  { id: 'sell-design-service', label: 'Sell design service' },
  { id: 'sell-app-service', label: 'Sell app/vibe coding service' },
  { id: 'platform-monetization', label: 'Build platform monetization' },
  { id: 'international-visibility', label: 'Grow international visibility' },
  { id: 'relocation-career', label: 'Support relocation/career positioning' },
  { id: 'test-digital-product', label: 'Test digital product idea' },
  { id: 'build-proof', label: 'Build portfolio proof' },
]

export const WORK_TYPES = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard', sub: 'Admin / Analytics' },
  { id: 'hero-section', icon: '🖼', label: 'Hero Section', sub: 'Landing page' },
  { id: 'navbar', icon: '☰', label: 'Navigation', sub: 'Nav / Header' },
  { id: 'flyer', icon: '📄', label: 'Flyer', sub: 'Print / Digital' },
  { id: 'logo', icon: '◉', label: 'Logo', sub: 'Brand mark' },
  { id: 'brand-mockup', icon: '🎨', label: 'Brand System', sub: 'Identity' },
  { id: 'billboard', icon: '🪧', label: 'Billboard', sub: 'Outdoor' },
  { id: 'mobile-app', icon: '📱', label: 'Mobile App', sub: 'iOS / Android' },
  { id: 'landing-page', icon: '🌐', label: 'Landing Page', sub: 'Full page' },
  { id: 'pitch-deck', icon: '📑', label: 'Pitch Deck', sub: 'Presentation' },
  { id: 'social-design', icon: '📲', label: 'Social Design', sub: 'Posts / Ads' },
  { id: '3d-render', icon: '🏢', label: '3D Render', sub: 'Real estate' },
  { id: 'ui-screen', icon: '⚡', label: 'UI Screen', sub: 'App interface' },
  { id: 'animation', icon: '✨', label: 'Motion / Anim', sub: 'CSS / JS' },
  { id: 'prd-document', icon: '📋', label: 'PRD / Doc', sub: 'Product spec' },
  { id: 'brochure', icon: '📰', label: 'Brochure', sub: 'Print' },
]

export const OFFER_TYPE_LABELS: Record<string, string> = {
  paid_audit: 'Paid Audit',
  design_service: 'Design Service',
  consulting: 'Consulting',
  digital_product: 'Digital Product',
  retainer: 'Retainer',
  career_positioning: 'Career Positioning',
  platform_monetization: 'Platform Monetization',
  app_building: 'App Building',
  ai_workflow: 'AI Workflow',
}

interface SeedIdea {
  title: string
  pillar: Pillar
  category: string
  platform: Platform
  format: ContentFormat
  intent: Intent
  incomeRoute: IncomeRoute
  score: number
}

export const SEED_IDEAS: SeedIdea[] = [
  // ═══════ ORIGINAL 56 IDEAS ════════════════════════════

  // ─── AUTHORITY (12) ───────────────────────────────────
  { title: "I'm a Design Engineer—here's why that title matters more than UX/UI", pillar: 'Authority', category: 'Design Engineering', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'build-authority', incomeRoute: 'Career/Relocation', score: 28 },
  { title: 'The 3 decisions that turned my Lagos studio from a service shop into a product studio', pillar: 'Authority', category: 'Studio Business', platform: 'LinkedIn', format: 'X Thread', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 27 },
  { title: 'How I write production React code with design constraints baked in', pillar: 'Authority', category: 'Frontend/Code', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'build-authority', incomeRoute: 'Foreign Client Lead', score: 26 },
  { title: 'My design-to-code handoff document: the exact template I use', pillar: 'Authority', category: 'Design Engineering', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'sell-paid-audit', incomeRoute: 'Paid Audit', score: 27 },
  { title: 'Why I prototype in code, not Figma—and when I still choose Figma', pillar: 'Authority', category: 'Design Engineering', platform: 'LinkedIn', format: 'Short Video Script', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 26 },
  { title: 'The "component-first" thinking that makes my frontend work maintainable', pillar: 'Authority', category: 'Frontend/Code', platform: 'X', format: 'X Thread', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 25 },
  { title: 'PRD Generator: how I turned a 3-day design sprint into a 20-minute prompt', pillar: 'Authority', category: 'AI Tools', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 28 },
  { title: 'The Lagos Stack Problem: why local context breaks global frameworks', pillar: 'Authority', category: 'Africa/Lagos', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 28 },
  { title: 'What hiring managers actually mean when they say "Design Engineer" (translated from 15 JDs)', pillar: 'Authority', category: 'Career/Relocation', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'relocation-career', incomeRoute: 'Career/Relocation', score: 26 },
  { title: '5 system design principles I apply to product design (and vice versa)', pillar: 'Authority', category: 'Product Building', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 25 },
  { title: 'How I scope a week-long build sprint: from idea to deployed MVP', pillar: 'Authority', category: 'Product Building', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'sell-app-service', incomeRoute: 'Vibe Coding / App', score: 27 },
  { title: 'The art of "designing in the browser"—my real-time setup', pillar: 'Authority', category: 'Design Engineering', platform: 'LinkedIn', format: 'Short Video Script', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 24 },

  // ─── BEHIND-THE-BUILD (13) ────────────────────────────
  { title: "I rebuilt our entire onboarding flow in a weekend—here's the commit history", pillar: 'Behind-the-Build', category: 'Frontend/Code', platform: 'LinkedIn', format: 'X Thread', intent: 'build-proof', incomeRoute: 'Portfolio Authority', score: 26 },
  { title: 'Building a PRD generator: the 14-day log from prompt engineering to first paid user', pillar: 'Behind-the-Build', category: 'AI Tools', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 27 },
  { title: 'What happened when I replaced our project manager with a Notion bot', pillar: 'Behind-the-Build', category: 'AI Tools', platform: 'LinkedIn', format: 'Short Video Script', intent: 'build-authority', incomeRoute: 'AI Workflow Setup', score: 24 },
  { title: "The studio's brand refresh we didn't announce—and the feedback we got anyway", pillar: 'Behind-the-Build', category: 'Brand Identity', platform: 'Instagram', format: 'Instagram Carousel', intent: 'build-proof', incomeRoute: 'Design Service', score: 23 },
  { title: 'How we build client projects with zero design files, only live prototypes', pillar: 'Behind-the-Build', category: 'Studio Business', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 27 },
  { title: 'My daily stack as a Design Engineer in Lagos (tools, power backup, commute)', pillar: 'Behind-the-Build', category: 'Career/Relocation', platform: 'LinkedIn', format: 'Short Video Script', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 26 },
  { title: 'The 1-week build sprint I documented from Monday to Sunday', pillar: 'Behind-the-Build', category: 'Product Building', platform: 'LinkedIn', format: 'X Thread', intent: 'sell-app-service', incomeRoute: 'Vibe Coding / App', score: 26 },
  { title: 'Why I abandoned Framework X for Framework Y on a client project', pillar: 'Behind-the-Build', category: 'Frontend/Code', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 24 },
  { title: '3 AI prompts I use to review my own code before pushing', pillar: 'Behind-the-Build', category: 'AI Tools', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 24 },
  { title: 'Rebranding a Lagos fintech in 48 hours—the uncut process', pillar: 'Behind-the-Build', category: 'Brand Identity', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 25 },
  { title: "Our studio's failed subscription product: the post-mortem", pillar: 'Behind-the-Build', category: 'Studio Business', platform: 'LinkedIn', format: 'X Thread', intent: 'build-proof', incomeRoute: 'Portfolio Authority', score: 24 },
  { title: 'Live debugging a production bug while clients are watching', pillar: 'Behind-the-Build', category: 'Frontend/Code', platform: 'LinkedIn', format: 'Short Video Script', intent: 'build-proof', incomeRoute: 'Portfolio Authority', score: 23 },
  { title: 'How I trained a custom GPT to write project briefs in my tone', pillar: 'Behind-the-Build', category: 'AI Tools', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 24 },

  // ─── PERSPECTIVE (14) ─────────────────────────────────
  { title: 'Lagos tech scene is not "Silicon Valley"—and that\'s its competitive advantage', pillar: 'Perspective', category: 'Africa/Lagos', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 28 },
  { title: "Why most African startups don't need a Head of Design (and what they need instead)", pillar: 'Perspective', category: 'Africa/Lagos', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 26 },
  { title: 'The Design Engineer role is a blunt weapon against agency bloat', pillar: 'Perspective', category: 'Design Engineering', platform: 'LinkedIn', format: 'X Thread', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 25 },
  { title: "I stopped doing free discovery calls—here's what I do instead", pillar: 'Perspective', category: 'Studio Business', platform: 'LinkedIn', format: 'Short Video Script', intent: 'sell-paid-audit', incomeRoute: 'Paid Audit', score: 26 },
  { title: 'The uncomfortable truth about international relocation as a Nigerian creative', pillar: 'Perspective', category: 'Career/Relocation', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'relocation-career', incomeRoute: 'Career/Relocation', score: 26 },
  { title: '"Brand identity" is not a logo. It\'s a promise you keep in code.', pillar: 'Perspective', category: 'Brand Identity', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Design Service', score: 25 },
  { title: "Why I think AI won't replace designers—it'll replace those who can't prototype", pillar: 'Perspective', category: 'AI Tools', platform: 'LinkedIn', format: 'Short Video Script', intent: 'build-authority', incomeRoute: 'AI Workflow Setup', score: 24 },
  { title: 'African startups should stop copying Western product patterns', pillar: 'Perspective', category: 'Product Building', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 26 },
  { title: 'How I choose between a local and an international client (non-revenue factors)', pillar: 'Perspective', category: 'Studio Business', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'attract-foreign-clients', incomeRoute: 'Foreign Client Lead', score: 25 },
  { title: 'The "Figmaland" trap: when design tools become a substitute for taste', pillar: 'Perspective', category: 'Design Engineering', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 24 },
  { title: "Moving to Europe won't fix your career—learning to ship in public might", pillar: 'Perspective', category: 'Career/Relocation', platform: 'LinkedIn', format: 'X Thread', intent: 'relocation-career', incomeRoute: 'Career/Relocation', score: 26 },
  { title: '3 signs your "brand strategy" is just a Canva moodboard', pillar: 'Perspective', category: 'Brand Identity', platform: 'LinkedIn', format: 'Short Video Script', intent: 'sell-paid-audit', incomeRoute: 'Paid Audit', score: 23 },
  { title: 'The Lagos developer who works 6 hours and outpaces 12-hour grinders (systems, not hustle)', pillar: 'Perspective', category: 'Africa/Lagos', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 25 },
  { title: 'Why I stopped calling myself a "creative" and started calling myself a "builder"', pillar: 'Perspective', category: 'Design Engineering', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 25 },

  // ─── PROOF (12) ──────────────────────────────────────
  { title: 'From freelance gigs to a 7-figure product studio: revenue timeline (anonymized)', pillar: 'Proof', category: 'Studio Business', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'build-proof', incomeRoute: 'Portfolio Authority', score: 27 },
  { title: "Our PRD Generator hit 500 users in 3 weeks—here's the launch strategy", pillar: 'Proof', category: 'AI Tools', platform: 'LinkedIn', format: 'X Thread', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 27 },
  { title: 'Client result: redesigned this fintech app, increased conversion by 47%', pillar: 'Proof', category: 'Design Engineering', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 28 },
  { title: 'The 72-hour design sprint that landed a global contract', pillar: 'Proof', category: 'Studio Business', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'attract-foreign-clients', incomeRoute: 'Foreign Client Lead', score: 27 },
  { title: 'I built 4 AI tools in 4 weeks—what I learned about product market fit', pillar: 'Proof', category: 'AI Tools', platform: 'LinkedIn', format: 'X Thread', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 26 },
  { title: 'A client gave us a 2/10 on NPS. How we turned it into a case study', pillar: 'Proof', category: 'Brand Identity', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'build-proof', incomeRoute: 'Design Service', score: 25 },
  { title: 'My portfolio overhaul: before/after metrics (speed, organic reach, DM rate)', pillar: 'Proof', category: 'Career/Relocation', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-proof', incomeRoute: 'Career/Relocation', score: 27 },
  { title: "We reduced a banking app's time-to-first-transaction by 60%", pillar: 'Proof', category: 'Product Building', platform: 'LinkedIn', format: 'Short Video Script', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 26 },
  { title: 'How we used this exact content matrix to book 3 international retainers', pillar: 'Proof', category: 'Studio Business', platform: 'LinkedIn', format: 'X Thread', intent: 'attract-foreign-clients', incomeRoute: 'Foreign Client Lead', score: 27 },
  { title: 'From Lagos to remote: the exact steps I took to land a EU-based Design Engineer role', pillar: 'Proof', category: 'Career/Relocation', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'relocation-career', incomeRoute: 'Career/Relocation', score: 28 },
  { title: 'The AI tool I built that now handles 30% of our client onboarding', pillar: 'Proof', category: 'AI Tools', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 27 },
  { title: "Our studio's 12-month growth mapped (team, revenue, churn)", pillar: 'Proof', category: 'Studio Business', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'build-proof', incomeRoute: 'Portfolio Authority', score: 26 },

  // ═══════ 44 NEW IDEAS (EXTENDING TO 100) ═════════════

  // ─── AUTHORITY (12 new) ──────────────────────────────
  { title: 'The design engineer’s advantage in remote-first teams', pillar: 'Authority', category: 'Design Engineering', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 27 },
  { title: 'How to present a portfolio as a Design Engineer (not just a UI/UX collection)', pillar: 'Authority', category: 'Career/Relocation', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'relocation-career', incomeRoute: 'Career/Relocation', score: 26 },
  { title: 'The technical side of brand identity: building design tokens that scale', pillar: 'Authority', category: 'Brand Identity', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Design Service', score: 25 },
  { title: 'Why real estate brands need a design engineer, not just a graphic designer', pillar: 'Authority', category: 'Real Estate Marketing', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 26 },
  { title: 'My 4-step framework for auditing a product’s UX without seeing the code', pillar: 'Authority', category: 'UI/UX', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'sell-paid-audit', incomeRoute: 'Paid Audit', score: 26 },
  { title: 'How I use AI to generate user stories from a single product goal', pillar: 'Authority', category: 'AI Tools', platform: 'LinkedIn', format: 'Short Video Script', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 27 },
  { title: 'The art of “code-first” design: why I start every project with a React sandbox', pillar: 'Authority', category: 'Design Engineering', platform: 'LinkedIn', format: 'Behind-the-Build', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 27 },
  { title: 'A step-by-step guide to turning a design audit into a paid engagement', pillar: 'Authority', category: 'Studio Business', platform: 'LinkedIn', format: 'X Thread', intent: 'sell-paid-audit', incomeRoute: 'Paid Audit', score: 27 },
  { title: 'The 5-minute PRD: how I capture a client’s needs in a quick spec', pillar: 'Authority', category: 'Product Building', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-app-service', incomeRoute: 'Vibe Coding / App', score: 25 },
  { title: 'Lagos design trends that global brands should pay attention to', pillar: 'Authority', category: 'Africa/Lagos', platform: 'LinkedIn', format: 'Long Video Outline', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 26 },
  { title: 'Why I built my own PRD tool instead of using Notion or Google Docs', pillar: 'Authority', category: 'AI Tools', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 26 },
  { title: 'How I use design sprints to teach clients how to brief better', pillar: 'Authority', category: 'Studio Business', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 25 },

  // ─── BEHIND-THE-BUILD (12 new) ───────────────────────
  { title: 'Behind the scenes: my laptop setup for mobile Lagos power cuts', pillar: 'Behind-the-Build', category: 'Career/Relocation', platform: 'LinkedIn', format: 'Short Video Script', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 24 },
  { title: 'The actual prompt chain I use to generate a complete PRD', pillar: 'Behind-the-Build', category: 'AI Tools', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 27 },
  { title: 'How I turned a client’s moodboard into a full brand system in 3 days', pillar: 'Behind-the-Build', category: 'Brand Identity', platform: 'Instagram', format: 'Instagram Carousel', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 26 },
  { title: 'Why I moved from Vercel to Netlify for my portfolio (and back)', pillar: 'Behind-the-Build', category: 'Frontend/Code', platform: 'X', format: 'X Thread', intent: 'build-proof', incomeRoute: 'Portfolio Authority', score: 23 },
  { title: 'A day in the life: running a design studio from Yaba', pillar: 'Behind-the-Build', category: 'Africa/Lagos', platform: 'LinkedIn', format: 'Short Video Script', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 25 },
  { title: 'How I built a client feedback tool inside WhatsApp (no app needed)', pillar: 'Behind-the-Build', category: 'AI Tools', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-app-service', incomeRoute: 'AI Workflow Setup', score: 26 },
  { title: 'The exact script I use to send cold pitches to foreign clients', pillar: 'Behind-the-Build', category: 'Studio Business', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'attract-foreign-clients', incomeRoute: 'Foreign Client Lead', score: 27 },
  { title: 'I rebuilt our landing page with Astro and Tailwind—here’s why it’s faster', pillar: 'Behind-the-Build', category: 'Frontend/Code', platform: 'LinkedIn', format: 'Case Study', intent: 'build-proof', incomeRoute: 'Portfolio Authority', score: 25 },
  { title: 'How I teach junior designers to think in components', pillar: 'Behind-the-Build', category: 'Design Engineering', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 24 },
  { title: 'Our design team’s async workflow for remote clients across time zones', pillar: 'Behind-the-Build', category: 'Studio Business', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'attract-foreign-clients', incomeRoute: 'Foreign Client Lead', score: 26 },
  { title: 'The Notion database that runs our entire studio operations', pillar: 'Behind-the-Build', category: 'Studio Business', platform: 'LinkedIn', format: 'Behind-the-Build', intent: 'build-proof', incomeRoute: 'Portfolio Authority', score: 25 },
  { title: 'How I document component props so developers never ask me “what’s the state?”', pillar: 'Behind-the-Build', category: 'Design Engineering', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 25 },

  // ─── PERSPECTIVE (12 new) ────────────────────────────
  { title: 'The real reason Nigerian creatives get stuck at “local” rates', pillar: 'Perspective', category: 'Career/Relocation', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'international-visibility', incomeRoute: 'Career/Relocation', score: 26 },
  { title: 'Why “move fast and break things” is dangerous for African fintech', pillar: 'Perspective', category: 'Product Building', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 25 },
  { title: 'Design is not charity: why premium services cost what they cost', pillar: 'Perspective', category: 'Pricing & Business', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 25 },
  { title: 'I don’t believe in “design thinking” workshops for small teams—here’s what I do', pillar: 'Perspective', category: 'Design Engineering', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 24 },
  { title: 'The dangerous gap between “UX designer” and “frontend developer” in Nigeria', pillar: 'Perspective', category: 'Africa/Lagos', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 26 },
  { title: 'Why “good design” is a bad metric—talk about outcomes instead', pillar: 'Perspective', category: 'Design Engineering', platform: 'X', format: 'X Thread', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 24 },
  { title: 'AI won’t make you a better designer; shipping will', pillar: 'Perspective', category: 'AI Tools', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 23 },
  { title: 'How I unlearned “client is king” and started qualifying leads', pillar: 'Perspective', category: 'Studio Business', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-paid-audit', incomeRoute: 'Paid Audit', score: 25 },
  { title: 'Why your portfolio needs to show the “ugly middle” of projects', pillar: 'Perspective', category: 'Career/Relocation', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-proof', incomeRoute: 'Career/Relocation', score: 25 },
  { title: 'The difference between building a brand and making things pretty', pillar: 'Perspective', category: 'Brand Identity', platform: 'LinkedIn', format: 'Instagram Carousel', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 24 },
  { title: 'If you can’t explain your value in one sentence, you’re losing money', pillar: 'Perspective', category: 'Pricing & Business', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 25 },
  { title: 'Why I stopped calling myself a freelancer and started calling myself a studio owner', pillar: 'Perspective', category: 'Studio Business', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'build-authority', incomeRoute: 'Portfolio Authority', score: 25 },

  // ─── PROOF (8 new) ───────────────────────────────────
  { title: 'How a LinkedIn carousel brought us a £2,000 retainer client', pillar: 'Proof', category: 'Content Strategy', platform: 'LinkedIn', format: 'Case Study', intent: 'attract-foreign-clients', incomeRoute: 'Retainer', score: 27 },
  { title: 'From idea to first sale: monetising my PRD Generator in one week', pillar: 'Proof', category: 'AI Tools', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-app-service', incomeRoute: 'Digital Product', score: 26 },
  { title: 'Our Twitter thread that got 50,000 impressions and 3 consultation bookings', pillar: 'Proof', category: 'Content Strategy', platform: 'X', format: 'X Thread', intent: 'sell-paid-audit', incomeRoute: 'Paid Audit', score: 26 },
  { title: 'The Behance project that got me a DM from a UK agency', pillar: 'Proof', category: 'Career/Relocation', platform: 'Portfolio', format: 'Portfolio Story', intent: 'relocation-career', incomeRoute: 'Career/Relocation', score: 27 },
  { title: 'A real estate billboard design that increased site visits by 30%', pillar: 'Proof', category: 'Real Estate Marketing', platform: 'LinkedIn', format: 'Before/After', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 26 },
  { title: 'The pitch deck that closed a £10k branding project', pillar: 'Proof', category: 'Pitch Decks', platform: 'LinkedIn', format: 'LinkedIn Post', intent: 'sell-design-service', incomeRoute: 'Design Service', score: 28 },
  { title: 'How I used my content matrix to publish 30 posts in 30 days (and what happened)', pillar: 'Proof', category: 'Content Strategy', platform: 'LinkedIn', format: 'Case Study', intent: 'build-proof', incomeRoute: 'Platform Monetization', score: 25 },
  { title: 'This one “build in public” tweet got me a remote contract', pillar: 'Proof', category: 'Product Building', platform: 'X', format: 'X Thread', intent: 'attract-foreign-clients', incomeRoute: 'Foreign Client Lead', score: 26 },
]