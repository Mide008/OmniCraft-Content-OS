import type { GenerateRequest, GenerateResponse, AIProvider } from '@/types'
import { localGenerate } from '@/lib/generators/local'

const SYSTEM_PROMPT = `You are a senior content strategist and ghostwriter for Olumide Sajowa — a Nigerian senior designer and design engineer with 20+ years across graphics, printing, branding, UI/UX, product building, AI-assisted workflows, and real estate marketing. He is the founder of OmniCraft Studios, based in Lagos.

He wants to attract foreign clients, paid audits, design services, platform monetization income, and relocation/career opportunities in the UK, UAE, Netherlands, and Canada.

WRITING RULES:
- Write in first person as Olumide
- Voice: direct, mature, calm, specific, practical, premium — never generic or desperate
- Short paragraphs. Strong first line. Real experience referenced.
- Never use: "game-changer", "revolutionize", "in today's fast-paced world", "I'm thrilled to announce", "leverage", "unlock your potential"
- Soft commercial signals are better than desperate CTAs
- Every piece of content must connect to a money route, authority route, or career route
- International readability matters — write for a global audience
- If content relates to concept work, label it clearly as concept or experiment
- Do not invent fake client names or fake case studies

OUTPUT: Return valid JSON matching the GenerateResponse schema exactly.`

function buildUserPrompt(request: GenerateRequest): string {
  return `Generate content for this request:

Topic/Input: "${request.topic}"
Platform: ${request.platform}
Content Type: ${request.contentType}
Intent: ${request.intent}
Income Route: ${request.incomeRoute}
Tone: ${request.tone}
CTA Tone: ${request.ctaTone}
Timeframe: ${request.timeframe}
${request.assetContext ? `Asset Context: ${request.assetContext}` : ''}
${request.trendContext ? `Trend Context: ${request.trendContext}` : ''}

Return a JSON object with these exact fields:
{
  "strategy": "Content strategy explanation (2-3 sentences)",
  "platformRecommendation": "Best platform and why",
  "whyThisCanMoveCloserToMoney": "Specific income path explanation",
  "incomeRoute": "Primary income route",
  "globalClientAngle": "How this attracts international clients",
  "relocationCareerAngle": "How this supports career/relocation goals",
  "fullContent": "Complete copy-paste-ready post — long form, human, mature, not generic",
  "alternateHooks": ["Hook 1", "Hook 2", "Hook 3", "Hook 4"],
  "softCTA": "Soft commercial signal",
  "directCTA": "Direct offer or action",
  "visualDirection": "What visual to use or create",
  "productionNotes": "How to film/record/design this",
  "carouselSlides": [{"slideNumber": 1, "headline": "...", "body": "..."}],
  "xThread": ["Tweet 1", "Tweet 2", "Tweet 3", "Tweet 4", "Tweet 5", "Tweet 6", "Tweet 7"],
  "shortVideoScript": "Full video script with hooks, body, CTA, production notes",
  "repurposePlan": [{"format": "...", "platform": "...", "angle": "..."}],
  "followUpIdeas": ["Idea 1", "Idea 2", "Idea 3"],
  "suggestedOffer": "Specific offer to attach to this content",
  "difficulty": "Low",
  "incomeDistanceScore": 5
}`
}

async function callGemini(prompt: string, userPrompt: string): Promise<GenerateResponse | null> {
  const key = process.env.GEMINI_API_KEY
  if (!key) return null
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${prompt}\n\n${userPrompt}` }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.7, maxOutputTokens: 4000 },
        }),
      }
    )
    const data = await res.json()
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text
    if (!text) return null
    return { ...JSON.parse(text), provider: 'gemini' }
  } catch { return null }
}

async function callGroq(systemPrompt: string, userPrompt: string): Promise<GenerateResponse | null> {
  const key = process.env.GROQ_API_KEY
  if (!key) return null
  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: 'llama-3.1-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 4000,
        response_format: { type: 'json_object' },
      }),
    })
    const data = await res.json()
    const text = data.choices?.[0]?.message?.content
    if (!text) return null
    return { ...JSON.parse(text), provider: 'groq' }
  } catch { return null }
}

async function callOpenRouter(systemPrompt: string, userPrompt: string): Promise<GenerateResponse | null> {
  const key = process.env.OPENROUTER_API_KEY
  if (!key) return null
  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.1-70b-instruct:free',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        response_format: { type: 'json_object' },
      }),
    })
    const data = await res.json()
    const text = data.choices?.[0]?.message?.content
    if (!text) return null
    return { ...JSON.parse(text), provider: 'openrouter' }
  } catch { return null }
}

async function callOpenAI(systemPrompt: string, userPrompt: string): Promise<GenerateResponse | null> {
  const key = process.env.OPENAI_API_KEY
  if (!key) return null
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
      }),
    })
    const data = await res.json()
    const text = data.choices?.[0]?.message?.content
    if (!text) return null
    return { ...JSON.parse(text), provider: 'openai' }
  } catch { return null }
}

async function callAnthropic(systemPrompt: string, userPrompt: string): Promise<GenerateResponse | null> {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key) return null
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-haiku-20241022',
        max_tokens: 4000,
        system: systemPrompt + '\n\nAlways respond with valid JSON only.',
        messages: [{ role: 'user', content: userPrompt }],
      }),
    })
    const data = await res.json()
    const text = data.content?.[0]?.text
    if (!text) return null
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) return null
    return { ...JSON.parse(jsonMatch[0]), provider: 'anthropic' }
  } catch { return null }
}

export async function generateContent(request: GenerateRequest): Promise<GenerateResponse> {
  const systemPrompt = SYSTEM_PROMPT
  const userPrompt = buildUserPrompt(request)
  const preferred = request.provider || (process.env.DEFAULT_AI_PROVIDER as AIProvider) || 'local'

  // Try preferred provider first, then cascade
  const providerOrder: AIProvider[] = preferred === 'local'
    ? ['gemini', 'groq', 'openrouter', 'openai', 'anthropic']
    : [preferred, 'gemini', 'groq', 'openrouter', 'openai', 'anthropic']

  for (const provider of providerOrder) {
    let result: GenerateResponse | null = null
    if (provider === 'gemini') result = await callGemini(systemPrompt, userPrompt)
    else if (provider === 'groq') result = await callGroq(systemPrompt, userPrompt)
    else if (provider === 'openrouter') result = await callOpenRouter(systemPrompt, userPrompt)
    else if (provider === 'openai') result = await callOpenAI(systemPrompt, userPrompt)
    else if (provider === 'anthropic') result = await callAnthropic(systemPrompt, userPrompt)
    if (result) return result
  }

  // Always fall back to local generator
  return localGenerate(request)
}

export function getProviderStatus(): Record<AIProvider, 'connected' | 'missing-key' | 'local'> {
  return {
    gemini: process.env.GEMINI_API_KEY ? 'connected' : 'missing-key',
    groq: process.env.GROQ_API_KEY ? 'connected' : 'missing-key',
    openrouter: process.env.OPENROUTER_API_KEY ? 'connected' : 'missing-key',
    openai: process.env.OPENAI_API_KEY ? 'connected' : 'missing-key',
    anthropic: process.env.ANTHROPIC_API_KEY ? 'connected' : 'missing-key',
    local: 'local',
  }
}
