import process from 'node:process'

const TELEGRAM_API_URL = 'https://api.telegram.org'

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(body),
  }
}

export async function handler(event) {
  if (event.httpMethod !== 'POST')
    return json(405, { ok: false, error: 'Method not allowed' })

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId)
    return json(500, { ok: false, error: 'Telegram is not configured' })

  let payload

  try {
    payload = JSON.parse(event.body || '{}')
  }
  catch {
    return json(400, { ok: false, error: 'Invalid JSON' })
  }

  const message = typeof payload.message === 'string' ? payload.message.trim() : ''

  if (!message)
    return json(400, { ok: false, error: 'Message is required' })

  const response = await fetch(`${TELEGRAM_API_URL}/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: 'HTML',
    }),
  })

  if (!response.ok)
    return json(502, { ok: false, error: 'Telegram request failed' })

  return json(200, { ok: true })
}
