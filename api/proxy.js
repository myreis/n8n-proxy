export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Only POST allowed' });
  }

  try {
    const n8nWebhookUrl = 'https://n8n.srv1056735.hstgr.cloud/webhook/lead-capture'; // senin webhook URL'in
    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    if (response.ok) {
      return res.status(200).json({ message: '✅ Sent successfully to n8n.' });
    } else {
      const errorText = await response.text();
      console.error('n8n error:', errorText);
      return res.status(response.status).json({ error: '❌ n8n error', details: errorText });
    }
  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: '❌ Proxy error', details: err.message });
  }
}
