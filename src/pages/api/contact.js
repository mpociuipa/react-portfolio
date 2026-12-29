import crypto from "crypto";

// --- Best-effort, in-memory rate limiting ---------------------------------
// HONEST CAVEAT: on Vercel serverless this Map does NOT persist reliably.
// Each cold start gets a fresh Map, and concurrent instances each keep their
// own. So this is a weak *first* layer, not real protection. The real
// defenses here are: the honeypot (stateless) + server-side validation +
// secrets living on the server. For production-grade limiting use a shared
// store (e.g. Upstash Redis) or a CAPTCHA (Cloudflare Turnstile).
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000;
const MAX_REQUESTS = 3;

const LIMITS = { name: 100, email: 254, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clientIp(req) {
  // Trust boundary: on Vercel, x-real-ip is set BY the platform to the real
  // client IP, so it is trustworthy. x-forwarded-for is a client-influenced
  // list on the left; only the entry Vercel appends is reliable. Prefer
  // x-real-ip; fall back to the first x-forwarded-for hop, then the socket.
  return (
    req.headers["x-real-ip"] ||
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket.remoteAddress ||
    "unknown"
  );
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Fail loudly on misconfig instead of leaking a confusing downstream error.
  if (
    !process.env.BREVO_API_KEY ||
    !process.env.CONTACT_TO ||
    !process.env.CONTACT_FROM
  ) {
    console.error(
      "Contact route misconfigured — missing env: " +
        [
          !process.env.BREVO_API_KEY && "BREVO_API_KEY",
          !process.env.CONTACT_TO && "CONTACT_TO",
          !process.env.CONTACT_FROM && "CONTACT_FROM",
        ]
          .filter(Boolean)
          .join(", "),
    );
    return res.status(500).json({ message: "Server not configured" });
  }

  const ip = clientIp(req);
  const now = Date.now();
  const hits = (rateLimitMap.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW,
  );
  hits.push(now);
  rateLimitMap.set(ip, hits);
  if (hits.length > MAX_REQUESTS) {
    return res.status(429).json({ message: "Too many requests. Please wait." });
  }

  const body = req.body || {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  // Honeypot: a hidden field real users never see. A bot that fills it is
  // dropped — and we return 200 so it gets no signal that it was caught.
  const honeypot = typeof body.company === "string" ? body.company : "";

  if (honeypot) {
    return res.status(200).json({ success: true });
  }

  // Server-side validation. THIS is the trust boundary — the browser's
  // `required` attributes are UI, not security, and are trivially bypassed.
  if (!name || name.length > LIMITS.name) {
    return res.status(400).json({ message: "Invalid name" });
  }
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) {
    return res.status(400).json({ message: "Invalid email" });
  }
  if (!message || message.length > LIMITS.message) {
    return res.status(400).json({ message: "Invalid message" });
  }

  try {
    // Send via Brevo transactional email (server secret, no client keys).
    // textContent (plain text) avoids HTML/email injection in the inbox.
    // replyTo is the SUBMITTED address — unverified and spoofable, so it is
    // only a convenience, never proof of who sent it.
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: {
          name: "Portfolio Contact",
          email: process.env.CONTACT_FROM,
        },
        to: [{ email: process.env.CONTACT_TO }],
        replyTo: { email, name },
        subject: `Portfolio contact from ${name}`,
        textContent: `From: ${name} <${email}> (unverified)\n\n${message}`,
      }),
    });

    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      console.error("Brevo error", r.status, detail.slice(0, 200));
      return res.status(502).json({ message: "Email service error" });
    }

    // Repudiation: a minimal audit trail. No message body, no raw email in
    // the log — the email is hashed so logs don't leak PII.
    console.log(
      JSON.stringify({
        evt: "contact_sent",
        ip,
        ts: new Date().toISOString(),
        emailHash: crypto
          .createHash("sha256")
          .update(email)
          .digest("hex")
          .slice(0, 12),
      }),
    );

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
}
