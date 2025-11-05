export default async function handler(req, res) {
  const { url, token } = req.query;

  if (token !== process.env.PROXY_TOKEN) {
    return res.status(403).json({ error: "Token inválido" });
  }

  if (!url) {
    return res.status(400).json({ error: "URL faltante" });
  }

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36",
      },
    });

    const html = await response.text();
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.status(200).send(html);
  } catch (err) {
    return res.status(500).json({ error: "Error interno", details: err.message });
  }
}