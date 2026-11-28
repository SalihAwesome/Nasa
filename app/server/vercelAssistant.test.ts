import { expect, test } from 'vitest'
import { GET, POST } from '../../api/project-assistant'

const url = 'https://tayf.example/api/project-assistant'
const ask = (content: string, headers: Record<string, string> = {}) => POST(new Request(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID(), Origin: new URL(url).origin, ...headers },
  body: JSON.stringify([{ role: 'user', content }]),
}))

test('tells the page that visitors cannot save an API key', async () => {
  const response = GET()
  expect(response.headers.get('content-type')).toContain('application/json')
  expect(await response.json()).toMatchObject({ configurable: false })
})

test('answers a how-to question from the quick help without an API key', async () => {
  const response = await ask('How do I compare two sites?')
  expect(response.status).toBe(200)
  const reply = await response.json()
  expect(reply.answer).toMatch(/^1\. Open Compare sites/)
  expect(reply.sources).toEqual(['docs/assistant-help.md'])
})

test('refuses a question sent from another website', async () => {
  const response = await ask('How do I compare two sites?', { Origin: 'https://elsewhere.example' })
  expect(response.status).toBe(403)
})

test('refuses a question with no Origin header', async () => {
  const response = await POST(new Request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
    body: JSON.stringify([{ role: 'user', content: 'How do I compare two sites?' }]),
  }))
  expect(response.status).toBe(403)
})

test('rejects a request without a request ID', async () => {
  const response = await ask('How do I compare two sites?', { 'Idempotency-Key': '' })
  expect(response.status).toBe(400)
})
