'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import type { ContentIdea } from '@/types'

export default function ContentOS({ initialIdeas }: { initialIdeas?: ContentIdea[] }) {
  const ideas = useStore((s) => s.ideas)
  const [search, setSearch] = useState('')
  const [pillarFilter, setPillarFilter] = useState('all')
  const [formatFilter, setFormatFilter] = useState('all')

  const filtered = ideas.filter((idea) => {
    const matchSearch =
      idea.title.toLowerCase().includes(search.toLowerCase()) ||
      idea.hook.toLowerCase().includes(search.toLowerCase()) ||
      idea.id.toLowerCase().includes(search.toLowerCase())
    const matchPillar = pillarFilter === 'all' || idea.pillar === pillarFilter
    const matchFormat = formatFilter === 'all' || idea.format === formatFilter
    return matchSearch && matchPillar && matchFormat
  })

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">📐 Content Matrix</h1>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Search ideas..."
          className="bg-gray-800 border border-gray-700 rounded px-3 py-1.5 text-sm flex-1 min-w-[180px]"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="bg-gray-800 border border-gray-700 rounded px-3 py-1.5 text-sm"
          value={pillarFilter}
          onChange={(e) => setPillarFilter(e.target.value)}
        >
          <option value="all">All Pillars</option>
          <option value="Authority">Authority</option>
          <option value="Behind-the-Build">Behind-the-Build</option>
          <option value="Perspective">Perspective</option>
          <option value="Proof">Proof</option>
        </select>
        <select
          className="bg-gray-800 border border-gray-700 rounded px-3 py-1.5 text-sm"
          value={formatFilter}
          onChange={(e) => setFormatFilter(e.target.value)}
        >
          <option value="all">All Formats</option>
          <option value="LinkedIn Post">LinkedIn Post</option>
          <option value="X Thread">X Thread</option>
          <option value="Instagram Carousel">Instagram Carousel</option>
          <option value="Short Video Script">Short Video Script</option>
          <option value="Long Video Outline">Long Video Outline</option>
          <option value="Case Study">Case Study</option>
          <option value="Behind-the-Build">Behind-the-Build</option>
          <option value="Before/After">Before/After</option>
        </select>
      </div>

      {/* Idea Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((idea) => (
          <div
            key={idea.id}
            className="bg-gray-900 border border-gray-800 rounded-lg p-4 hover:border-indigo-500 transition cursor-pointer"
          >
            <div className="text-xs text-gray-500 mb-1">
              {idea.id.slice(0, 7)} · {idea.category}
            </div>
            <div className="text-sm font-semibold leading-snug">{idea.title}</div>
            {idea.hook && (
              <div className="text-xs text-gray-400 mt-1 italic">“{idea.hook}”</div>
            )}
            <div className="flex gap-1 mt-2 flex-wrap">
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-900/40 text-indigo-300">
                {idea.pillar}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">
                {idea.format}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-green-900/40 text-green-300">
                {idea.status}
              </span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            No ideas match your filters.
          </div>
        )}
      </div>
    </div>
  )
}