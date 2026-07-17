import {
  LayoutDashboard, Sparkles, Grid3x3, FileEdit, CalendarDays,
  TrendingUp, FolderOpen, Tag, Radar, Kanban, BarChart3, ShieldCheck, Settings,
} from 'lucide-react'

export const NAV_ITEMS = [
  { id: 'dashboard', href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'what-to-post', href: '/what-to-post', label: 'What Should I Post?', icon: Sparkles, highlight: true },
  { id: 'matrix', href: '/matrix', label: 'Content Matrix', icon: Grid3x3 },
  { id: 'scripts', href: '/scripts', label: 'Script Studio', icon: FileEdit },
  { id: 'planner', href: '/planner', label: 'Weekly Planner', icon: CalendarDays },
  { id: 'income', href: '/income', label: 'Income Lab', icon: TrendingUp },
  { id: 'assets', href: '/assets', label: 'Asset Library', icon: FolderOpen },
  { id: 'offers', href: '/offers', label: 'Offer Bank', icon: Tag },
  { id: 'trends', href: '/trends', label: 'Trend Radar', icon: Radar },
  { id: 'pipeline', href: '/pipeline', label: 'Pipeline', icon: Kanban },
  { id: 'analytics', href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'proof', href: '/proof', label: 'Proof Library', icon: ShieldCheck },
  { id: 'settings', href: '/settings', label: 'Settings', icon: Settings },
] as const

export const MOBILE_NAV_ITEMS = [
  { id: 'dashboard', href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'what-to-post', href: '/what-to-post', label: 'Post?', icon: Sparkles },
  { id: 'scripts', href: '/scripts', label: 'Scripts', icon: FileEdit },
  { id: 'income', href: '/income', label: 'Income', icon: TrendingUp },
  { id: 'settings', href: '/settings', label: 'More', icon: Settings },
] as const
