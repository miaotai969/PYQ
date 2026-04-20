export async function POST(request) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  const accessPassword = process.env.ACCESS_PASSWORD

  if (!apiKey) {
    return Response.json({ error: 'API Key 未配置' }, { status: 500 })
  }

  const body = await request.json()
  const { prompt, password } = body

  if (accessPassword && password !== accessPassword) {
    return Response.json({ error: '访问密码错误' }, { status: 401 })
  }

  if (!prompt) {
    return Response.json({ error: '缺少 prompt 参数' }, { status: 400 })
  }

  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  const data = await resp.json()

  if (!resp.ok) {
    const msg = data?.error?.message || '调用失败'
    return Response.json({ error: msg }, { status: resp.status })
  }

  const text = data.content?.find(b => b.type === 'text')?.text || ''
  return Response.json({ text })
}
