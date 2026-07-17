import { NextRequest, NextResponse } from 'next/server'
import { generateContent } from '@/lib/ai/providers'
import type { GenerateRequest } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest = await req.json()

    if (!body.topic || body.topic.trim().length === 0) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
    }

    const result = await generateContent(body)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Generate API error:', error)
    return NextResponse.json(
      { error: 'Generation failed. Falling back to local generator on client.' },
      { status: 500 }
    )
  }
}
