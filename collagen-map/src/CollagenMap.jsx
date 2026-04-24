import { useState } from "react";

const COLORS = {
  dark: "#1a1a2e",
  purple: "#6c5ce7",
  gold: "#c8a951",
  green: "#27ae60",
  blue: "#2980b9",
  red: "#c0392b",
  orange: "#e67e22",
  white: "#ffffff",
  cream: "#fdf8ef",
  softBg: "#f5f3ff",
  body: "#3d3d3d",
  soft: "#888",
  border: "#e0dcd7",
  greenBg: "#e8f8f0",
  redBg: "#fdedec",
  blueBg: "#eaf2f8",
  warmBg: "#faf8f5",
};

const BUILDERS = [
  {
    marker: "Estradiol",
    emoji: "👑",
    role: "The Queen",
    impact: "Directly activates fibroblasts to produce collagen I, III + elastin. Drives hyaluronic acid synthesis.",
    when_low: "Up to 30% collagen loss in 5 years post-menopause. Thin, dry, sagging skin.",
    strength: 5,
    color: "#9b59b6",
  },
  {
    marker: "Free T3",
    emoji: "⚡",
    role: "The Engine",
    impact: "Regulates collagen gene expression. Tells fibroblasts to keep producing. Controls cell turnover speed.",
    when_low: "Fibroblasts slow down. Dull, rough skin. Slow healing. Premature wrinkles.",
    strength: 4,
    color: "#e74c3c",
  },
  {
    marker: "Vitamin D",
    emoji: "🛡️",
    role: "The Shield",
    impact: "Stimulates new collagen production AND suppresses MMPs (the enzymes that destroy collagen/elastin).",
    when_low: "Collagen breaks down faster than it's built. Accelerated fine lines + thinning.",
    strength: 4,
    color: "#27ae60",
  },
  {
    marker: "Ferritin",
    emoji: "🔩",
    role: "The Welder",
    impact: "Iron is required by prolyl hydroxylase to fold collagen into its functional triple-helix structure.",
    when_low: "Body assembles collagen but can't fold it properly. Structurally weak, defective collagen.",
    strength: 3,
    color: "#e67e22",
  },
  {
    marker: "B12",
    emoji: "🏗️",
    role: "The Recruiter",
    impact: "Required for DNA synthesis and fibroblast cell division. More fibroblasts = more collagen workers.",
    when_low: "Fewer fibroblasts available. Less collagen output even if other signals are strong.",
    strength: 2,
    color: "#3498db",
  },
];

const DESTROYERS = [
  {
    marker: "hs-CRP",
    emoji: "🔥",
    role: "The Arsonist",
    impact: "Chronic inflammation activates MMPs that degrade both collagen AND elastin simultaneously.",
    when_high: "Accelerated aging. Dullness, puffiness, redness. Treatments stop working.",
    strength: 5,
    color: "#c0392b",
  },
  {
    marker: "HbA1c",
    emoji: "🍬",
    role: "The Saboteur",
    impact: "Excess sugar permanently bonds to collagen/elastin (glycation), making them stiff, brittle, and yellow.",
    when_high: "Irreversible collagen damage. Sagging (elastin can't snap back). Yellowed skin tone.",
    strength: 5,
    color: "#e67e22",
  },
  {
    marker: "Cortisol",
    emoji: "🛑",
    role: "The Brake",
    impact: "Directly inhibits fibroblast collagen synthesis. Steals estrogen precursors (competes for same hormones).",
    when_high: "Skin thinning (same mechanism as steroid medications). Double hit: less production + less estrogen.",
    strength: 4,
    color: "#8e44ad",
  },
  {
    marker: "Homocysteine",
    emoji: "✂️",
    role: "The Scissor",
    impact: "Interferes with collagen cross-linking (weakens bonds). Damages elastin via oxidative stress.",
    when_high: "Weak collagen structure. Impaired blood flow reduces nutrient delivery to skin.",
    strength: 3,
    color: "#2c3e50",
  },
  {
    marker: "Fasting Insulin",
    emoji: "📈",
    role: "The Amplifier",
    impact: "Drives glycation (feeds HbA1c pathway) AND promotes chronic inflammation (raises CRP). Upstream trigger.",
    when_high: "Powers two other destroyers simultaneously. Acne, excess sebum, accelerated aging.",
    strength: 3,
    color: "#d35400",
  },
];

function StrengthBar({ level, color, max = 5 }) {
  return (
    <div style={{ display: "flex", gap: 2, marginTop: 4 }}>
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 18,
            height: 5,
            borderRadius: 3,
            background: i < level ? color : `${color}20`,
          }}
        />
      ))}
    </div>
  );
}

function MarkerCard({ data, type }) {
  const [expanded, setExpanded] = useState(false);
  const isBuilder = type === "builder";

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      style={{
        background: COLORS.white,
        border: `2px solid ${data.color}30`,
        borderRadius: 14,
        padding: "12px 14px",
        marginBottom: 8,
        cursor: "pointer",
        transition: "all 0.2s",
        boxShadow: expanded ? `0 4px 16px ${data.color}20` : "0 1px 4px rgba(0,0,0,0.04)",
        borderLeftWidth: 4,
        borderLeftColor: data.color,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>{data.emoji}</span>
          <div>
            <div style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 14, color: COLORS.dark }}>
              {data.marker}
            </div>
            <div style={{ fontSize: 10, color: data.color, fontWeight: 700, letterSpacing: 0.5 }}>
              {data.role}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 8, color: COLORS.soft, textTransform: "uppercase", letterSpacing: 0.5 }}>
              Impact
            </div>
            <StrengthBar level={data.strength} color={data.color} />
          </div>
          <span style={{ fontSize: 14, color: COLORS.soft, transform: expanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
            ▼
          </span>
        </div>
      </div>

      {expanded && (
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${data.color}15` }}>
          <div style={{ fontSize: 11.5, color: COLORS.body, lineHeight: 1.7, marginBottom: 8 }}>
            <b style={{ color: data.color }}>What it does:</b> {data.impact}
          </div>
          <div style={{
            background: isBuilder ? `${COLORS.red}08` : `${data.color}08`,
            border: `1px solid ${isBuilder ? COLORS.red : data.color}20`,
            borderRadius: 8,
            padding: "8px 12px",
            fontSize: 11,
            color: COLORS.body,
            lineHeight: 1.6,
          }}>
            <b style={{ color: isBuilder ? COLORS.red : data.color }}>
              {isBuilder ? "⚠️ When low:" : "⚠️ When high:"}
            </b>{" "}
            {isBuilder ? data.when_low : data.when_high}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CollagenMap() {
  return (
    <div style={{ background: COLORS.warmBg, minHeight: "100vh", padding: "20px 16px", fontFamily: "'Helvetica Neue', sans-serif" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <h1 style={{ fontFamily: "'Georgia', serif", fontSize: 24, color: COLORS.dark, margin: 0, letterSpacing: -0.5 }}>
            Your Collagen &amp; Elastin Production Line
          </h1>
          <p style={{ color: COLORS.purple, fontSize: 12, margin: "6px 0 0", fontStyle: "italic" }}>
            Every marker on your Glow Panel either builds or destroys collagen. Here's how.
          </p>
        </div>

        {/* Central visual */}
        <div style={{
          background: `linear-gradient(135deg, ${COLORS.cream}, ${COLORS.white})`,
          border: `2px solid ${COLORS.gold}`,
          borderRadius: 16,
          padding: "18px 20px",
          marginBottom: 20,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.gold, letterSpacing: 1, marginBottom: 10 }}>
            THE COLLAGEN BALANCE
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <div style={{
              background: COLORS.greenBg,
              border: `2px solid ${COLORS.green}`,
              borderRadius: 12,
              padding: "12px 20px",
              minWidth: 140,
            }}>
              <div style={{ fontSize: 24 }}>🏗️</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.green }}>5 Builders</div>
              <div style={{ fontSize: 9, color: COLORS.soft }}>making collagen + elastin</div>
            </div>

            <div style={{
              fontSize: 28,
              fontWeight: 800,
              color: COLORS.dark,
            }}>
              ⚖️
            </div>

            <div style={{
              background: COLORS.redBg,
              border: `2px solid ${COLORS.red}`,
              borderRadius: 12,
              padding: "12px 20px",
              minWidth: 140,
            }}>
              <div style={{ fontSize: 24 }}>💥</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.red }}>5 Destroyers</div>
              <div style={{ fontSize: 9, color: COLORS.soft }}>breaking it down</div>
            </div>
          </div>

          <div style={{
            marginTop: 14,
            fontSize: 11.5,
            color: COLORS.body,
            lineHeight: 1.7,
            maxWidth: 520,
            margin: "14px auto 0",
          }}>
            Your skin's firmness, elasticity, and glow depend on which side is winning.
            The Glow Panel measures both sides so you know exactly where to focus.
          </div>
        </div>

        {/* BUILDERS */}
        <div style={{
          background: `${COLORS.green}08`,
          border: `1px solid ${COLORS.green}20`,
          borderRadius: 16,
          padding: "16px 14px",
          marginBottom: 16,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{
              background: COLORS.green,
              color: COLORS.white,
              borderRadius: 8,
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 0.5,
            }}>
              BUILDERS
            </div>
            <span style={{ fontSize: 11, color: COLORS.soft }}>
              These markers help your body produce collagen &amp; elastin
            </span>
          </div>

          <div style={{
            background: COLORS.greenBg,
            borderRadius: 10,
            padding: "10px 14px",
            marginBottom: 12,
            fontSize: 11,
            color: COLORS.body,
            lineHeight: 1.6,
          }}>
            <b>The production line:</b> Estradiol activates fibroblasts → T3 tells them to keep working → Vitamin D protects their output → Ferritin folds the collagen properly → B12 makes sure there are enough fibroblasts to begin with
          </div>

          {BUILDERS.map((b, i) => (
            <MarkerCard key={i} data={b} type="builder" />
          ))}
        </div>

        {/* DESTROYERS */}
        <div style={{
          background: `${COLORS.red}06`,
          border: `1px solid ${COLORS.red}15`,
          borderRadius: 16,
          padding: "16px 14px",
          marginBottom: 16,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{
              background: COLORS.red,
              color: COLORS.white,
              borderRadius: 8,
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 0.5,
            }}>
              DESTROYERS
            </div>
            <span style={{ fontSize: 11, color: COLORS.soft }}>
              These markers break down collagen &amp; elastin when elevated
            </span>
          </div>

          <div style={{
            background: COLORS.redBg,
            borderRadius: 10,
            padding: "10px 14px",
            marginBottom: 12,
            fontSize: 11,
            color: COLORS.body,
            lineHeight: 1.6,
          }}>
            <b>The destruction chain:</b> Fasting Insulin drives glycation (HbA1c) AND inflammation (CRP) → CRP activates MMPs that shred collagen → HbA1c permanently stiffens what's left → Cortisol shuts down new production → Homocysteine weakens the structure
          </div>

          {DESTROYERS.map((d, i) => (
            <MarkerCard key={i} data={d} type="destroyer" />
          ))}
        </div>

        {/* The Punchline */}
        <div style={{
          background: COLORS.dark,
          borderRadius: 16,
          padding: "20px",
          color: COLORS.white,
          marginBottom: 16,
        }}>
          <h3 style={{ fontFamily: "'Georgia', serif", fontSize: 16, color: COLORS.gold, margin: "0 0 12px" }}>
            Why This Changes Everything About Treatments
          </h3>
          <div style={{ fontSize: 11.5, lineHeight: 1.8, color: "#ccc" }}>
            Microneedling, Radiesse, PRP, and LED therapy all work by triggering your body to produce <b style={{ color: COLORS.white }}>new collagen</b>. But if your builders are low and your destroyers are high, your body <b style={{ color: COLORS.white }}>literally cannot respond</b> to those treatments the way it should.
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginTop: 14,
          }}>
            <div style={{
              background: `${COLORS.red}30`,
              borderRadius: 10,
              padding: "12px 14px",
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.red, marginBottom: 4 }}>
                ❌ Without the Glow Panel
              </div>
              <div style={{ fontSize: 10, color: "#aaa", lineHeight: 1.6 }}>
                Client gets microneedling → body can't produce collagen response because CRP is high, D is low, estradiol is dropping → mediocre results → client blames the treatment → doesn't come back
              </div>
            </div>
            <div style={{
              background: `${COLORS.green}25`,
              borderRadius: 10,
              padding: "12px 14px",
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.green, marginBottom: 4 }}>
                ✅ With the Glow Panel
              </div>
              <div style={{ fontSize: 10, color: "#aaa", lineHeight: 1.6 }}>
                Client tests first → you optimize builders and reduce destroyers for 90 days → THEN do microneedling → body responds fully → incredible results → client becomes a lifer
              </div>
            </div>
          </div>
        </div>

        {/* Client-facing quote */}
        <div style={{
          background: COLORS.cream,
          border: `2px solid ${COLORS.gold}`,
          borderRadius: 16,
          padding: "18px 20px",
          textAlign: "center",
        }}>
          <div style={{ fontSize: 10, color: COLORS.gold, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>
            YOUR CONSULTATION SCRIPT
          </div>
          <div style={{
            fontFamily: "'Georgia', serif",
            fontSize: 13,
            color: COLORS.dark,
            lineHeight: 1.8,
            fontStyle: "italic",
            maxWidth: 540,
            margin: "0 auto",
          }}>
            "Every marker on this panel either helps your body build collagen and elastin, or actively destroys it. Right now I can see that your builders and destroyers are [balanced / tilted]. Before we do any aggressive treatments, let's get your builders winning — because once they are, everything we do together will work so much better."
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 16, fontSize: 9, color: COLORS.soft }}>
          Bestie Beauty Bar • The Glow Protocol • Tap any marker to expand
        </div>
      </div>
    </div>
  );
}
