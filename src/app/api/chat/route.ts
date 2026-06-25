import Anthropic from '@anthropic-ai/sdk'
import { buildSystemPrompt } from '@/lib/systemPrompt'
import { checkRateLimit } from '@/lib/rateLimit'
import type { Lang } from '@/lib/translations'

export const runtime = 'nodejs'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

type ChatMessage = { role: 'user' | 'assistant'; content: string }

const MAX_MESSAGES = 20
const MAX_MESSAGE_LENGTH = 2000

export async function POST(req: Request) {
  const identifier = req.headers.get('x-forwarded-for') ?? 'unknown'
  const rateLimit = checkRateLimit(identifier)
  if (!rateLimit.allowed) {
    return new Response('Too many requests. Please try again later.', {
      status: 429,
      headers: { 'Retry-After': String(rateLimit.retryAfterSeconds ?? 60) },
    })
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response('Chat is currently unavailable', { status: 500 })
  }

  const body = await req.json()
  const lang: Lang = body.lang === 'es' ? 'es' : 'en'
  const messages = body.messages as ChatMessage[]

  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response('Invalid request', { status: 400 })
  }

  const trimmed = messages
    .slice(-MAX_MESSAGES)
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_LENGTH) }))

  const stream = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 1024,
    system: buildSystemPrompt(lang),
    messages: trimmed,
    stream: true,
  })

  const encoder = new TextEncoder()
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }
      } catch (err) {
        controller.error(err)
        return
      }
      controller.close()
    },
  })

  return new Response(readable, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
