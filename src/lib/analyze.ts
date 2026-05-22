export interface AnalysisResult {
  id: string;
  text: string;
  truth: number;
  lie: number;
  confidence: number;
  emotional: number;
  suspicion: number;
  stress: number;
  aura: string;
  verdict: string;
  comment: string;
  timestamp: number;
}

const SUSPICIOUS = ["maybe", "i guess", "kind of", "sort of", "i think", "perhaps", "possibly", "not sure"];
const HESITATION = ["uh", "um", "well", "actually", "honestly", "literally", "basically"];
const EMOTIONAL = ["love", "hate", "scared", "afraid", "angry", "happy", "sad", "cry", "swear", "promise"];
const DECEPTIVE = ["never", "always", "trust me", "believe me", "to be honest", "truthfully", "i swear"];

const AURAS = [
  "Magenta Static 💫",
  "Soft Rose Glow 🌸",
  "Crimson Spike ⚡",
  "Violet Haze 🔮",
  "Neon Flicker 💖",
  "Onyx Shadow 🖤",
  "Holographic Mist ✨",
];

const VERDICTS_HIGH_TRUTH = ["Seems Emotionally Honest", "Aura Reads Authentic 💖", "Truthful Vibes Detected"];
const VERDICTS_MID = ["Mixed Signals Detected 👀", "Slightly Ambiguous", "Hidden Layers Present"];
const VERDICTS_LOW = ["Highly Suspicious 👀", "Potential Manipulation Detected", "Deception Patterns Found 🚨"];

const COMMENTS = [
  "Neural patterns suggest emotional turbulence.",
  "Micro-linguistic deflection detected in syntax.",
  "Confidence cadence remains within human bounds.",
  "Heartbeat rhythm misaligned with statement flow.",
  "Aura field oscillating at suspicious frequencies.",
  "Subconscious markers flag elevated stress vectors.",
];

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export function analyzeText(text: string): AnalysisResult {
  const lower = text.toLowerCase();
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const charCount = text.length;
  const avgLen = wordCount ? charCount / wordCount : 0;

  const count = (list: string[]) =>
    list.reduce((sum, k) => sum + (lower.match(new RegExp(`\\b${k}\\b`, "g"))?.length ?? 0), 0);

  const susCount = count(SUSPICIOUS);
  const hesCount = count(HESITATION);
  const emoCount = count(EMOTIONAL);
  const decCount = count(DECEPTIVE);
  const exclam = (text.match(/[!?]{2,}/g) ?? []).length;
  const caps = (text.match(/\b[A-Z]{3,}\b/g) ?? []).length;

  let lieScore = 20 + Math.random() * 15;
  lieScore += susCount * 6;
  lieScore += hesCount * 5;
  lieScore += decCount * 8;
  lieScore += exclam * 4;
  lieScore += caps * 3;
  if (avgLen > 0 && avgLen < 3.5) lieScore += 8;
  if (wordCount < 5) lieScore += 10;
  if (wordCount > 80) lieScore -= 5;

  lieScore = Math.max(5, Math.min(95, lieScore));
  const truth = Math.round(100 - lieScore);
  const lie = Math.round(lieScore);

  const confidence = Math.round(60 + Math.random() * 35);
  const emotional = Math.max(10, Math.min(95, Math.round(40 + emoCount * 10 + Math.random() * 20)));
  const suspicion = Math.round(lie * 0.8 + Math.random() * 15);
  const stress = Math.max(15, Math.min(98, Math.round(lie * 0.6 + exclam * 8 + Math.random() * 25)));

  const verdict =
    truth >= 65 ? pick(VERDICTS_HIGH_TRUTH) : truth >= 40 ? pick(VERDICTS_MID) : pick(VERDICTS_LOW);

  return {
    id: crypto.randomUUID(),
    text,
    truth,
    lie,
    confidence,
    emotional,
    suspicion,
    stress,
    aura: pick(AURAS),
    verdict,
    comment: pick(COMMENTS),
    timestamp: Date.now(),
  };
}
