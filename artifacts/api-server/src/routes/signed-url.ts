import { Router } from "express";

const router = Router();

const figureToEnvKey: Record<string, string> = {
  tesla: "TESLA_AGENT_ID",
  lincoln: "LINCOLN_AGENT_ID",
  einstein: "EINSTEIN_AGENT_ID",
  gandhi: "GANDHI_AGENT_ID",
  cleopatra: "CLEOPATRA_AGENT_ID",
};

router.get("/signed-url", async (req, res) => {
  const figure = String(req.query.figure ?? "").toLowerCase();

  if (!figure || !figureToEnvKey[figure]) {
    res.status(400).json({ error: "Invalid or missing figure parameter" });
    return;
  }

  const agentId = process.env[figureToEnvKey[figure]];
  if (!agentId) {
    req.log.error({ figure }, "Agent ID not configured");
    res
      .status(503)
      .json({ error: `Agent ID for ${figure} is not configured` });
    return;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    req.log.error("ELEVENLABS_API_KEY not set");
    res.status(503).json({ error: "ElevenLabs API key not configured" });
    return;
  }

  try {
    const url = `https://api.elevenlabs.io/v1/convai/conversation/get_signed_url?agent_id=${encodeURIComponent(agentId)}`;
    const response = await fetch(url, {
      headers: { "xi-api-key": apiKey },
    });

    if (!response.ok) {
      const text = await response.text();
      req.log.error({ status: response.status, text }, "ElevenLabs API error");
      res.status(502).json({ error: "Failed to get signed URL from ElevenLabs" });
      return;
    }

    const data = (await response.json()) as { signed_url: string };
    res.json({ signedUrl: data.signed_url });
  } catch (err) {
    req.log.error({ err }, "Error fetching signed URL");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
