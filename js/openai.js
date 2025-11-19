// openai.js - placeholder for calling OpenAI
// IMPORTANT: Do not put API keys inline. Put keys in server-side environment or use secure vault.
// This file is a frontend placeholder showing how you might call your server that talks to OpenAI.

async function askServer(prompt) {
  // Example: POST to /api/openai with JSON { prompt }
  const res = await fetch('/api/openai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });
  if (!res.ok) throw new Error('OpenAI request failed');
  return res.json();
}

// usage: askServer('Hello')
