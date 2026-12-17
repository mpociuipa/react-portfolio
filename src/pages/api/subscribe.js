// src/pages/api/subscribe.js

const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minutė
const MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 10_000; // atminties riba, kad Map neaugtų be galo

// Brevo DOI (double opt-in) nustatymai.
// Tai NE paslaptys — tiesiog konfigūracija. (BREVO_API_KEY lieka .env faile.)
const DOI_TEMPLATE_ID = 1; // tavo DOI šablono ID (su "optin" žyma)
const REDIRECT_URL = "https://react-portfolio-steel-ten.vercel.app/"; // kur nukreipti po patvirtinimo

// Modulio lygmens būsena.
// SVARBU: serverless aplinkoje (Vercel) ši atmintis NEDALIJAMA tarp egzempliorių
// ir išsivalo po "cold start". Tai tik "best effort" apsauga nuo atsitiktinio
// piktnaudžiavimo. Tikram, patikimam ribojimui reikia Upstash / Vercel KV.
const hits = new Map(); // ip -> number[] (laikų žymos)

function clientIp(req) {
  // Vercel pats nustato x-real-ip į TIKRĄ kliento IP — klientas jo pakeisti negali.
  // x-forwarded-for gali būti kliento paveiktas sąrašas, todėl imam tik PIRMĄ reikšmę.
  const real = req.headers["x-real-ip"];
  if (typeof real === "string" && real) return real.trim();
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd) return fwd.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function rateLimited(ip, now) {
  // Kai įrašų per daug, išvalom pasenusius, kad nebūtų atminties nutekėjimo.
  if (hits.size > MAX_TRACKED_IPS) {
    for (const [key, times] of hits) {
      const fresh = times.filter((t) => now - t < RATE_LIMIT_WINDOW);
      if (fresh.length) hits.set(key, fresh);
      else hits.delete(key);
    }
  }
  const times = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW);
  times.push(now);
  hits.set(ip, times);
  return times.length > MAX_REQUESTS;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Lengva papildoma patikra: naršyklės užklausos priimamos tik iš savo domeno.
  const allowedOrigins = [
    "https://react-portfolio-steel-ten.vercel.app",
    // "https://tavo-tikras-domenas.lt",
  ];
  const origin = req.headers.origin;
  if (origin && !allowedOrigins.includes(origin)) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const now = Date.now();
  if (rateLimited(clientIp(req), now)) {
    return res.status(429).json({ message: "Too many requests. Please wait." });
  }

  // Įvesties sutvarkymas: tipas, ilgis (RFC maksimumas 254), normalizacija.
  let { email } = req.body || {};
  if (typeof email !== "string" || email.length > 254) {
    return res.status(400).json({ message: "Invalid email" });
  }
  email = email.trim().toLowerCase();

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!valid) {
    return res.status(400).json({ message: "Invalid email" });
  }

  try {
    // Double opt-in: Brevo išsiunčia patvirtinimo laišką, o į sąrašą prideda
    // TIK po to, kai žmogus paspaudžia nuorodą laiške.
    const response = await fetch(
      "https://api.brevo.com/v3/contacts/doubleOptinConfirmation",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.BREVO_API_KEY,
        },
        body: JSON.stringify({
          email,
          includeListIds: [Number(process.env.BREVO_LIST_ID)],
          templateId: DOI_TEMPLATE_ID,
          redirectionUrl: REDIRECT_URL,
        }),
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      // Jau patvirtintas kontaktas — traktuojam kaip sėkmę.
      if (data.code === "duplicate_parameter") {
        return res
          .status(200)
          .json({ success: true, message: "Already subscribed" });
      }
      return res
        .status(response.status)
        .json({ success: false, message: data.message || "Brevo error" });
    }

    // Sėkmė: laiškas išsiųstas, bet prenumerata dar NEpatvirtinta.
    return res.status(200).json({
      success: true,
      message: "Check your inbox to confirm your subscription",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}
