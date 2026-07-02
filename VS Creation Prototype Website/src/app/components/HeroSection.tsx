import { motion } from "motion/react";
import { Music2, Zap, Star, Mic2, Flame, Sparkles, Volume2, Camera } from "lucide-react";
import { Logo } from "./Logo";

/* ── Animated EQ bar ─────────────────────────────────── */
function EQBar({ delay, minH, maxH }: { delay: number; minH: number; maxH: number }) {
  return (
    <motion.div
      className="w-1.5 rounded-full"
      style={{ background: "linear-gradient(180deg, #F3B982 0%, #E1A860 60%, #8B5E2A 100%)" }}
      animate={{ height: [minH, maxH, minH * 1.3, maxH * 0.7, minH] }}
      transition={{ duration: 1.1, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

/* ── Service pill button (like the reference UI kit) ─── */
function ServicePill({
  Icon,
  label,
  delay,
  active = false,
}: {
  Icon: React.ElementType;
  label: string;
  delay: number;
  active?: boolean;
}) {
  return (
    <motion.div
      className={`
        inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium cursor-default
        border transition-all duration-200
        ${active
          ? "bg-[#F3B982] text-[#131C25] border-[#F3B982] shadow-lg shadow-[#F3B982]/30"
          : "bg-[#1a2632] text-[#E1F2F0]/80 border-[#F3B982]/20 hover:border-[#F3B982]/50 hover:text-[#F3B982]"
        }
      `}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
    >
      <Icon size={15} strokeWidth={2} />
      {label}
    </motion.div>
  );
}

/* ── Icon-only toolbar button (bottom row of reference) ─ */
function ToolBtn({
  Icon,
  active = false,
  delay,
}: {
  Icon: React.ElementType;
  active?: boolean;
  delay: number;
}) {
  return (
    <motion.div
      className={`
        p-3 rounded-2xl border cursor-default transition-all duration-200
        ${active
          ? "bg-[#F3B982] text-[#131C25] border-[#F3B982] shadow-md shadow-[#F3B982]/25"
          : "bg-[#1a2632] text-[#E1F2F0]/60 border-[#F3B982]/15 hover:border-[#F3B982]/40 hover:text-[#F3B982]"
        }
      `}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.35 }}
      whileHover={{ scale: 1.08 }}
    >
      <Icon size={18} strokeWidth={1.8} />
    </motion.div>
  );
}

/* ── Waveform slider bar ─────────────────────────────── */
function WaveformBar({ progress, delay }: { progress: number; delay: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-[#1a2632] rounded-full overflow-hidden border border-[#F3B982]/10">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #F3B982, #E1F2F0)" }}
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ delay, duration: 1.2, ease: "easeOut" }}
        />
      </div>
      <div className="w-3 h-3 rounded-full border-2 border-[#F3B982] bg-[#131C25] flex-shrink-0 shadow-md shadow-[#F3B982]/40" />
    </div>
  );
}

const eqBars = [
  { delay: 0,    minH: 8,  maxH: 36 },
  { delay: 0.1,  minH: 12, maxH: 48 },
  { delay: 0.2,  minH: 6,  maxH: 52 },
  { delay: 0.08, minH: 16, maxH: 44 },
  { delay: 0.15, minH: 8,  maxH: 56 },
  { delay: 0.25, minH: 10, maxH: 40 },
  { delay: 0.05, minH: 14, maxH: 60 },
  { delay: 0.18, minH: 6,  maxH: 48 },
  { delay: 0.12, minH: 20, maxH: 36 },
  { delay: 0.22, minH: 8,  maxH: 52 },
  { delay: 0.07, minH: 12, maxH: 44 },
  { delay: 0.3,  minH: 10, maxH: 56 },
  { delay: 0.14, minH: 8,  maxH: 40 },
  { delay: 0.09, minH: 16, maxH: 48 },
  { delay: 0.2,  minH: 6,  maxH: 36 },
  { delay: 0.16, minH: 12, maxH: 60 },
];

export function HeroSection() {
  const goto = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 40%, #1B2735 0%, #131C25 55%, #0a1118 100%)" }}
    >
      {/* Ambient blob */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(243,185,130,0.06) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-10">

        {/* ── Logo ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          style={{ filter: "drop-shadow(0 0 32px rgba(243,185,130,0.35))" }}
        >
          <Logo className="w-40 h-40 sm:w-52 sm:h-52 object-contain" />
        </motion.div>

        {/* ── Brand + headline ─────────────────────────── */}
        <div className="text-center">
          <motion.p
            className="text-xs tracking-[0.4em] uppercase text-[#F3B982]/60 mb-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          >
            VS Creation &nbsp;·&nbsp; DJ Events
          </motion.p>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}
          >
            Choose Your{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #F3B982, #FFD79E)" }}
            >
              Perfect
            </span>{" "}
            Event Package
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg text-[#BFC8D2] max-w-xl mx-auto"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.6 }}
          >
            Professional DJ, Lighting &amp; Decoration crafted for unforgettable celebrations.
          </motion.p>
        </div>

        {/* ══════════════════════════════════════════════════════
            LOADING ELEMENTS — DJ UI Kit (reference style)
        ══════════════════════════════════════════════════════ */}
        <div className="w-full flex flex-col gap-5">

          {/* Row 1 — Animated EQ visualiser */}
          <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          >
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#E1F2F0]/25 mb-1">Live EQ</p>
            <div
              className="flex items-end gap-1.5 px-6 py-4 rounded-2xl border border-[#F3B982]/12"
              style={{ background: "rgba(26,38,50,0.6)", backdropFilter: "blur(12px)" }}
            >
              {eqBars.map((b, i) => (
                <EQBar key={i} {...b} />
              ))}
            </div>
          </motion.div>

          {/* Row 2 — Service pill buttons (like "Select / Add photos / Search" in reference) */}
          <div className="flex flex-col items-center gap-2">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#E1F2F0]/25">Services</p>
            <div className="flex flex-wrap justify-center gap-2">
              <ServicePill Icon={Music2}  label="Book DJ"      delay={0.85} active />
              <ServicePill Icon={Zap}     label="Lighting"     delay={0.9}  />
              <ServicePill Icon={Volume2} label="Sound"        delay={0.95} />
              <ServicePill Icon={Sparkles}label="Decoration"   delay={1.0}  />
              <ServicePill Icon={Flame}   label="Pyros"        delay={1.05} />
              <ServicePill Icon={Camera}  label="360° Camera"  delay={1.1}  />
            </div>
          </div>

          {/* Row 3 — Waveform/progress bars (like the slider row in reference) */}
          <motion.div
            className="w-full max-w-sm mx-auto px-4 py-4 rounded-2xl border border-[#F3B982]/12 flex flex-col gap-3"
            style={{ background: "rgba(26,38,50,0.6)", backdropFilter: "blur(12px)" }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.5 }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#E1F2F0]/30 text-center mb-1">Satisfaction Level</p>
            <div className="flex items-center gap-2 text-xs text-[#E1F2F0]/50">
              <span className="w-20 text-right">DJ Mix</span>
              <WaveformBar progress={92} delay={1.2} />
            </div>
            <div className="flex items-center gap-2 text-xs text-[#E1F2F0]/50">
              <span className="w-20 text-right">Lighting</span>
              <WaveformBar progress={88} delay={1.35} />
            </div>
            <div className="flex items-center gap-2 text-xs text-[#E1F2F0]/50">
              <span className="w-20 text-right">Overall</span>
              <WaveformBar progress={97} delay={1.5} />
            </div>
          </motion.div>

          {/* Row 4 — Icon toolbar (like icon action row in reference) */}
          <motion.div
            className="flex justify-center gap-2"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.5 }}
          >
            <ToolBtn Icon={Music2}   delay={1.35} active />
            <ToolBtn Icon={Mic2}     delay={1.4}  />
            <ToolBtn Icon={Sparkles} delay={1.45} />
            <ToolBtn Icon={Flame}    delay={1.5}  />
            <ToolBtn Icon={Star}     delay={1.55} />
            <ToolBtn Icon={Volume2}  delay={1.6}  />
          </motion.div>

        </div>

        {/* ── CTA buttons ──────────────────────────────── */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-3"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }}
        >
          <motion.button
            onClick={() => goto("pricing")}
            className="px-8 py-3.5 rounded-full font-semibold text-[#131C25] text-sm tracking-wide shadow-lg"
            style={{ background: "linear-gradient(135deg, #F3B982, #FFD79E)" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 28px rgba(243,185,130,0.45)" }}
            whileTap={{ scale: 0.96 }}
          >
            View Packages
          </motion.button>
          <motion.a
            href="https://wa.me/918754869519"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-white text-sm tracking-wide border border-[#25D366]/40 bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#25D366]">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat with Vijay
          </motion.a>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-8 border border-[#F3B982]/25 rounded-full flex justify-center pt-1.5">
          <motion.div
            className="w-1 h-2 rounded-full bg-[#F3B982]"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
