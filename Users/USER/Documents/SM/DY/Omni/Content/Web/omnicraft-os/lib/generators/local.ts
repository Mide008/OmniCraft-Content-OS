import type { GenerateRequest, GenerateResponse, CarouselSlide, RepurposeItem } from '@/types'

const USER_CONTEXT = {
  name: 'Olumide Sajowa',
  title: 'Design Engineer · Brand to Backend',
  location: 'Lagos, Nigeria',
  experience: '20+ years in graphics, printing, branding, and creative execution. 10+ years UI/UX. 5+ years design engineering, product building, and AI-assisted workflows.',
  studio: 'OmniCraft Studios',
}

function buildLinkedInPost(topic: string, pillarHint: string): string {
  const intro = deriveIntro(topic)
  const body = deriveBody(topic)
  const close = deriveClose(topic)
  return `${intro}\n\n${body}\n\n${close}`
}

function deriveIntro(topic: string): string {
  const t = topic.toLowerCase()
  if (t.includes('flyer')) return `Most flyers fail before anyone reads them.\n\nNot because the design is ugly.\n\nBecause the flyer is trying to carry too many responsibilities at once.`
  if (t.includes('logo') && t.includes('brand')) return `A logo is not a brand.\n\nI have had to explain this more times than I can count.\n\nAnd every time, the conversation unlocks something the client did not realise they needed to think about.`
  if (t.includes('hero') || t.includes('landing')) return `A hero section should not explain the whole company.\n\nIt should make one thing obvious:\n\nWhat you do, who it is for, and why they should stay.`
  if (t.includes('dashboard')) return `Most dashboards show data.\n\nVery few help people decide anything.\n\nThere is a significant difference between those two things.`
  if (t.includes('ux') || t.includes('design starts')) return `Good UX does not start in Figma.\n\nIt starts in a conversation.\n\nOr in watching someone fail to complete a task that should have been obvious.`
  if (t.includes('real estate')) return `Real estate marketing has one job before it has any other job:\n\nSell trust.\n\nNot the floor plan. Not the square footage. Not the render. Trust.`
  if (t.includes('ai') && t.includes('taste')) return `AI does not replace taste.\n\nIt can generate output at speed. It cannot tell you which output is right for this brief, this audience, this moment.`
  if (t.includes('print') || t.includes('printing')) return `Print taught me something digital design does not always teach:\n\nMistakes are expensive.\n\nWhen something goes to press wrong, you feel it. Immediately. Permanently.`
  if (t.includes('prd') || t.includes('documentation')) return `Most development problems I have seen were not technical problems.\n\nThey were clarity problems that became technical problems because nobody wrote anything down.`
  if (t.includes('vibe') || t.includes('shipping') || t.includes('build')) return `Shipping is a design skill.\n\nNot in the sense that designers should write all the code.\n\nIn the sense that the judgment required to decide when something is done is the same judgment required to design it well.`
  if (t.includes('nigerian') || t.includes('african') || t.includes('lagos')) return `Nigerian designers are building work that competes with anything being produced internationally.\n\nThe gap is rarely the work.\n\nIt is almost always the language used to position it.`
  if (t.includes('relocation') || t.includes('foreign client') || t.includes('international')) return `Working with international clients is not about being less Nigerian.\n\nIt is about understanding what they need to see before they trust someone they cannot meet in person.`
  if (t.includes('audit')) return `The most useful thing you can do for a design that is not working is not to redesign it.\n\nIt is to understand why it is not working first.`
  if (t.includes('navbar') || t.includes('navigation')) return `A navbar is not decoration.\n\nIt is a decision tree.\n\nEvery link in it should answer one question: where does this person need to go next?`
  if (t.includes('billboard')) return `A billboard must communicate in under three seconds.\n\nNot because the audience is lazy.\n\nBecause they are moving.`
  if (t.includes('3d') || t.includes('motion') || t.includes('animation')) return `3D and motion can make a brand feel alive.\n\nBut they can also make it feel noisy.\n\nThe difference is always in the purpose behind the movement.`
  return `${topic}.\n\nThis is something I have been thinking about across several projects.\n\nThe pattern keeps appearing in different forms.`
}

function deriveBody(topic: string): string {
  const t = topic.toLowerCase()
  if (t.includes('flyer')) return `The client wants the logo bigger.\nThe phone number bigger.\nThe address bigger.\nAll services listed.\nAll products listed.\nTen photos.\nThree slogans.\nEvery social handle.\n\nAnd then they expect it to look premium.\n\nA flyer should do one clear job:\nHelp the right person understand the offer quickly enough to take the next step.\n\nThat means hierarchy.\n\nThe headline leads.\nThe image supports.\nThe offer is clear.\nThe CTA is obvious.\nThe design guides the eye.\n\nI learned this across years of graphics, print production, and real estate marketing.\n\nPrint especially teaches discipline. Once a poor layout goes to press, the mistake is expensive.\n\nThe real skill is not adding everything.\nIt is knowing what to remove.`
  if (t.includes('logo') && t.includes('brand')) return `A logo is a mark.\n\nA brand is everything that mark makes people feel — the colours, the typography, the tone of voice, the way problems get handled, the visual consistency across materials.\n\nA logo can be well-designed and still fail to build a brand.\n\nBecause the logo is just one element in a system that needs to work together.\n\nI have worked on brand identity for companies across real estate, technology, and services. The ones that succeed over time are the ones that treat the logo as the beginning of a visual language, not the end of a design job.\n\nConsistency is what creates recognition.\nRecognition is what creates trust.\nTrust is what creates preference.`
  if (t.includes('dashboard')) return `A dashboard that shows data is doing half the job.\n\nThe other half is helping the person looking at it understand what to do next.\n\nThat requires decisions about hierarchy — what is most important? What needs attention now? What is just context?\n\nIt requires understanding the user's actual question, not just the data available.\n\nI have built and audited several dashboards. The ones that work are not the ones with the most charts. They are the ones that make the user's most important question answerable in the first five seconds of looking.`
  if (t.includes('real estate')) return `Before a buyer considers the price, they need to feel that the developer is credible.\n\nBefore they believe the render, they need to believe the brand.\n\nThis is why cheap-looking real estate marketing is so damaging. It does not just look bad. It signals risk.\n\nPremium buyers have options. They will not spend significant money with a company whose materials signal that they do not take presentation seriously.\n\nI work in real estate marketing at Chase Real Estate and I see this pattern repeatedly. The properties that sell at target price are the ones where the brand has done the trust work before the sales conversation begins.`
  return `This observation comes from real project experience across ${USER_CONTEXT.experience.toLowerCase()}.\n\nThe pattern is consistent: the work that fails does so not because the execution was poor, but because the thinking before the execution was unclear.\n\nClarity is a design decision.\nHierarchy is a business decision.\nPresentation is a trust decision.\n\nThese three things are related. Getting one wrong tends to undermine the others.`
}

function deriveClose(topic: string): string {
  const t = topic.toLowerCase()
  if (t.includes('flyer') || t.includes('audit')) return `A flyer should not say everything.\n\nIt should make the next action obvious.\n\nThis is why I treat layout as communication, not decoration.`
  if (t.includes('real estate') || t.includes('luxury')) return `Real estate marketing is not about looking expensive.\n\nIt is about making the buyer feel that buying this property is the rational, safe, aspirational decision.\n\nDesign is how you make that argument before anyone opens a brochure.`
  if (t.includes('nigerian') || t.includes('african') || t.includes('lagos')) return `The work is already there.\n\nThe positioning is the next step.\n\nAnd positioning is a skill that can be learned.`
  return `Experience teaches you to identify this earlier.\n\nAnd to solve it before it becomes visible in the final product.`
}

function buildXThread(topic: string): string[] {
  const t = topic.toLowerCase()
  const intro = deriveIntro(topic).split('\n\n')[0]
  return [
    `${intro}\n\nThread on what I have learned from ${topic.toLowerCase()}:`,
    `1/ Most people approach this wrong from the start.\n\nThey focus on the output before they understand the problem.\n\nThe output is the last 10% of the work.`,
    `2/ The first question is always: what does this need to do?\n\nNot how should it look.\n\nWhat job is this piece of work being hired to do?`,
    `3/ Once you know the job, everything else becomes clearer.\n\nHierarchy. Tone. Structure. Length. CTA.\n\nThese are all answers to the question of what the work needs to do.`,
    `4/ ${deriveBody(topic).split('\n\n')[0]}`,
    `5/ The work that gets remembered is not the work that tries to do everything.\n\nIt is the work that does one thing so well that the audience feels it immediately.`,
    `6/ This is what ${USER_CONTEXT.experience.split('.')[0].toLowerCase()} teaches you.\n\nNot aesthetics. Judgment.`,
    `7/ If you are building, designing, or marketing something that is not landing the way you expected — the answer is almost always in the brief, not the execution.\n\nDM me if you want a second eye.`,
  ]
}

function buildCarouselSlides(topic: string): CarouselSlide[] {
  return [
    { slideNumber: 1, headline: topic, body: 'Swipe for the breakdown →' },
    { slideNumber: 2, headline: 'The Common Mistake', body: deriveIntro(topic).split('\n\n')[0] },
    { slideNumber: 3, headline: 'Why It Happens', body: 'The brief is unclear. The objective is missing. The audience is assumed rather than defined.' },
    { slideNumber: 4, headline: 'What Good Looks Like', body: deriveBody(topic).split('\n\n')[0] },
    { slideNumber: 5, headline: 'The Principle', body: 'Clarity is a design decision. Hierarchy is a business decision. Presentation is a trust decision.' },
    { slideNumber: 6, headline: 'The Lesson', body: deriveClose(topic) },
    { slideNumber: 7, headline: 'From 20+ Years of Real Work', body: `${USER_CONTEXT.name} · ${USER_CONTEXT.studio} · Lagos` },
    { slideNumber: 8, headline: 'What questions do you have?', body: 'Drop them below. I read every reply.' },
  ]
}

function buildShortVideoScript(topic: string): string {
  const intro = deriveIntro(topic).split('\n\n')[0]
  return `[HOOK — 0:00–0:04]
"${intro}"

[NO INTRO. Start speaking immediately. No greeting. No 'Hey guys'.]

[BODY — 0:04–0:45]
Here is what most people miss about this:

${deriveBody(topic).split('\n\n').slice(0, 2).join('\n\n')}

[CLOSE — 0:45–0:55]
${deriveClose(topic)}

Follow if you want more of this.

[PRODUCTION NOTES]
— Talking head. Clean background or blurred office.
— Captions on. Always.
— B-roll: screen recordings, mockups, or Figma files where relevant.
— No music under the talking sections.
— 9:16 vertical for Reels and TikTok. 16:9 for YouTube.`
}

function buildRepurposePlan(topic: string, platform: string): RepurposeItem[] {
  return [
    { format: 'X Thread', platform: 'X', angle: `7-part thread breaking down ${topic.toLowerCase()} — one principle per tweet` },
    { format: 'Instagram Carousel', platform: 'Instagram', angle: `Visual breakdown: before/after or principle-by-principle slides` },
    { format: 'Short Video Script', platform: 'TikTok', angle: `45-second opinion piece starting with the most provocative line` },
    { format: 'Quote Post', platform: 'Instagram', angle: `Single strongest line from the post as a typographic quote graphic` },
    { format: 'Newsletter', platform: 'Newsletter', angle: `Expanded version with a specific client story and a paid offer attached` },
    { format: 'Offer Post', platform: 'LinkedIn', angle: `Follow-up post turning the insight into a paid audit or consulting offer` },
  ]
}

function scoreIncomeDistance(intent: string, incomeRoute: string): number {
  if (intent.includes('sell') || intent.includes('offer')) return 2
  if (incomeRoute.includes('Paid Audit') || incomeRoute.includes('Design Service')) return 3
  if (incomeRoute.includes('Foreign Client') || incomeRoute.includes('Retainer')) return 4
  if (incomeRoute.includes('Platform Monetization') || incomeRoute.includes('Digital Product')) return 5
  if (incomeRoute.includes('Portfolio')) return 7
  return 5
}

export function localGenerate(request: GenerateRequest): GenerateResponse {
  const { topic, platform, contentType, intent, incomeRoute, tone, ctaTone } = request

  const fullContent = buildLinkedInPost(topic, '')
  const xThread = buildXThread(topic)
  const carouselSlides = buildCarouselSlides(topic)
  const shortVideoScript = buildShortVideoScript(topic)
  const repurposePlan = buildRepurposePlan(topic, platform)

  const isAudit = intent.includes('audit') || incomeRoute.includes('Audit')
  const isForeign = intent.includes('foreign') || intent.includes('international')
  const isRelocation = intent.includes('relocation') || incomeRoute.includes('Career')

  return {
    strategy: `This content positions you as a senior practitioner with lived experience across graphics, print, brand, UI/UX, and product building. Rather than stating your credentials, the content demonstrates them through specific observation and practical insight. The tone is calm and authoritative — not instructional from above, but peer-level expertise shared naturally. This approach builds trust more effectively than promotional content because the audience learns something before you ask anything of them.`,

    platformRecommendation: `LinkedIn first — your target audience of founders, creative leads, and international clients is most concentrated there. Then X for shorter opinion angles that can attract different audience segments. Instagram for visual proof posts when you have an asset to show.`,

    whyThisCanMoveCloserToMoney: `Content that demonstrates specific expertise — not generic advice — attracts two types of response: people who recognise the problem and want help solving it, and people who want to refer you to others who have that problem. Both are direct paths to paid work. Authority content is the slowest but most durable income route: it compounds over time into inbound leads that require no sales effort.`,

    incomeRoute: incomeRoute as any,

    globalClientAngle: `This content is internationally readable. The insight does not depend on local context — it speaks to a universal problem in design, communication, or business. International clients on LinkedIn and Dribbble will recognise the level of thinking. The Nigerian context, when mentioned, becomes a differentiator rather than a limitation: you are a senior practitioner operating at international standard from Lagos, which is a more interesting story than a generic designer from anywhere.`,

    relocationCareerAngle: isRelocation
      ? `This type of content is exactly what international hiring teams and creative directors look for when evaluating remote candidates. It shows you think at a strategic level, not just an execution level. Posting consistently at this standard builds a body of evidence that is more persuasive than a CV.`
      : `This content contributes to your international positioning over time. Every post that demonstrates strategic thinking adds evidence to the case that you operate at a global standard.`,

    fullContent,

    alternateHooks: [
      `${topic.split(' ').slice(0, 4).join(' ')} is one of the most misunderstood things in design.`,
      `I have seen this mistake in dozens of projects. It is always the same root cause.`,
      `Here is what nobody tells you about ${topic.toLowerCase()}.`,
      `The brief said ${topic.toLowerCase()}. The real problem was something else entirely.`,
    ],

    softCTA: isAudit
      ? `If you recognise this in your own materials, I offer paid audits that give you a clear picture of what is working and what is not.`
      : isForeign
      ? `If you are looking for a senior creative partner for a project — whether in design, brand identity, UX, or product direction — I am open to international remote work.`
      : `This is the kind of thinking I bring to every project I work on. If you want to discuss a brief, my details are in my profile.`,

    directCTA: isAudit
      ? `Book a paid audit — starting from £75. DM me or check my profile for details.`
      : isForeign
      ? `I am available for remote creative direction, brand identity, UX/UI, and product design projects. DM me to discuss.`
      : `If you are working on something that needs this level of thinking, let us talk. DM me.`,

    visualDirection: `Clean, text-forward post. If you have a supporting visual — a mockup, a before/after comparison, an annotated screenshot — attach it. The visual should support the insight, not replace it. Avoid stock images. Real work is always more compelling than staged imagery.`,

    productionNotes: `Write it. Read it aloud. If any sentence sounds like a caption or a marketing pamphlet, rewrite it. The test is: does this sound like something a senior practitioner would say to a peer over coffee? If yes, it is ready. If not, remove the adjectives and cut the length by 20%.`,

    carouselSlides,
    xThread,
    shortVideoScript,
    repurposePlan,

    followUpIdeas: [
      `Follow-up post: share a specific project example that illustrates the same principle`,
      `Offer post: turn the insight into a paid audit or consultation offer`,
      `Question post: ask your audience what their version of this problem looks like`,
      `Before/after: if you have visual work that demonstrates this, show it`,
      `Thread: expand the single insight into a 6-part framework`,
    ],

    suggestedOffer: isAudit
      ? `Paid audit — review their materials and deliver a written report with specific recommendations`
      : isForeign
      ? `Design consultation session — 90-minute paid session to review their challenge and recommend direction`
      : `Brand identity audit or design consultation — turns the content's insight into a direct paid service`,

    difficulty: 'Low',
    incomeDistanceScore: scoreIncomeDistance(intent, incomeRoute),
    provider: 'local',
  }
}
