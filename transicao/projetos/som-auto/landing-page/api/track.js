export default async function handler(req, res) {
  const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map(function (value) { return value.trim(); })
    .filter(Boolean);
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({error: "Method not allowed"});

  const pixelId = process.env.META_PIXEL_ID;
  const accessToken = process.env.META_API_TOKEN;
  if (!pixelId || !accessToken) {
    return res.status(503).json({error: "Meta CAPI não configurada"});
  }

  const body = req.body || {};
  if (!body.event_name || !body.event_id) {
    return res.status(400).json({error: "event_name e event_id são obrigatórios"});
  }

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const payload = {
    data: [{
      event_name: body.event_name,
      event_id: body.event_id,
      event_time: body.event_time || Math.floor(Date.now() / 1000),
      event_source_url: body.event_source_url,
      action_source: "website",
      user_data: {
        client_ip_address: ip,
        client_user_agent: body.user_agent || "",
        ...(body.fbc ? {fbc: body.fbc} : {}),
        ...(body.fbp ? {fbp: body.fbp} : {})
      },
      custom_data: body.custom_data || {}
    }]
  };

  try {
    const response = await fetch(
      "https://graph.facebook.com/v18.0/" + encodeURIComponent(pixelId) + "/events?access_token=" + encodeURIComponent(accessToken),
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
      }
    );
    const result = await response.json();
    return res.status(response.ok ? 200 : 502).json(result);
  } catch (error) {
    return res.status(500).json({error: "Falha ao enviar evento"});
  }
}

