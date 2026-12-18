export const aiConfigured = Boolean(process.env.GROQ_API_KEY && process.env.GROQ_MODEL);
export async function ai(system, prompt) {
  if (!aiConfigured) return null;
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.GROQ_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL,
      messages: [{
        role: 'system',
        content: system
      }, {
        role: 'user',
        content: prompt
      }],
      temperature: 0.2,
      max_tokens: 350
    }),
    signal: AbortSignal.timeout(15000)
  });
  if (!r.ok) throw Error('Groq request failed. Verify the API key and model.');
  return (await r.json()).choices?.[0]?.message?.content || null;
}
