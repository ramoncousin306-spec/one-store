export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  try {
    const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
    const apiRes = await fetch("https://mayoristas.epicodes.com.ar/api.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    const text = await apiRes.text();
    res.setHeader("Content-Type", "application/json");
    return res.status(apiRes.status).send(text);
  } catch (err) {
    return res.status(500).json({ ok: false, error: String(err) });
  }
}
