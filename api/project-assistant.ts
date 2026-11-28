import { createAssistant, errorBody, RequestError } from '../app/server/projectAssistant.js'

const assistant = createAssistant({ key: process.env.OPENAI_API_KEY, model: process.env.OPENAI_MODEL })
const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers })

export function GET() {
  return json(200, { ...assistant.status(), configurable: false })
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get('origin')
    if (origin && origin !== new URL(request.url).origin) throw new RequestError(403, 'Open the assistant from the project website.')
    return json(200, await assistant.ask({
      contentType: request.headers.get('content-type'),
      id: request.headers.get('idempotency-key'),
      body: await request.text(),
    }))
  } catch (error) {
    const { status, body } = errorBody(error)
    return json(status, body)
  }
}
