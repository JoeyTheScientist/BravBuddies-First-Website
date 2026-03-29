"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

/* Simulated SMS messages that appear one by one */
const messages = [
  { from: "SGT Okafor", unit: "B Co", text: "Available. MOS 12B. POV.", delay: 0.2 },
  { from: "SPC Diaz", unit: "HHC", text: "Available. Certified HAZMAT.", delay: 0.9 },
  { from: "SSG Williams", unit: "A Co", text: "Available. NTC qualified.", delay: 1.6 },
  { from: "CPL Chen", unit: "B Co", text: "Available. 5-ton licensed.", delay: 2.3 },
];

/* Stat rows that fill in after messages appear */
const stats = [
  { label: "Available now", value: 247, total: 312, color: "#cbb26b" },
  { label: "Qualified personnel", value: 89, total: 247, color: "#cbb26b" },
  { label: "Assets deployable", value: 34, total: 40, color: "#cbb26b" },
];

export default function HeroDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [showStats, setShowStats] = useState(false);

  /* Sequentially reveal messages, then show stats */
  useEffect(() => {
    if (!isInView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    messages.forEach((_, i) => {
      timers.push(
        setTimeout(() => setVisibleMessages(i + 1), 800 + i * 700)
      );
    });
    timers.push(setTimeout(() => setShowStats(true), 800 + messages.length * 700 + 300));

    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <div ref={ref} className="relative">
      {/* Outer glow */}
      <div
        className="absolute -inset-4 rounded-2xl opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, #cbb26b 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-xl overflow-hidden border border-[#576d69]/40 bg-[#1e2b29] shadow-2xl"
        role="img"
        aria-label="TRACKED Command Console — simulated dashboard showing real-time responder check-ins and deployment readiness"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#293533] border-b border-[#576d69]/30">
          <div className="flex gap-1.5" aria-hidden="true">
            <div className="w-2.5 h-2.5 rounded-full bg-[#576d69]/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#576d69]/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#576d69]/60" />
          </div>
          <div className="flex-1 flex justify-center">
            <span className="font-barlow-condensed text-[10px] tracking-[0.18em] uppercase text-[#cbb26b]/70">
              TRACKED · Command Console
            </span>
          </div>
          {/* Live indicator */}
          <div className="flex items-center gap-1.5">
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-[#cbb26b]"
              aria-hidden="true"
            />
            <span className="font-barlow-condensed text-[9px] tracking-wider uppercase text-[#cbb26b]/60">
              Live
            </span>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Activation header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-barlow-condensed text-[9px] tracking-[0.18em] uppercase text-[#576d69] mb-0.5">
                Activation · 06:42 EST
              </p>
              <p className="font-barlow text-xs font-semibold text-[#d8c691]/90">
                State Emergency · All units
              </p>
            </div>
            <div className="text-right">
              <p className="font-barlow-condensed text-[9px] tracking-[0.15em] uppercase text-[#576d69] mb-0.5">
                Responses
              </p>
              <motion.p
                className="font-alice text-lg text-[#cbb26b]"
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              >
                {visibleMessages * 61}{" "}
                <span className="text-xs text-[#576d69] font-barlow">
                  / 312
                </span>
              </motion.p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#40514e]" aria-hidden="true" />

          {/* SMS message feed */}
          <div>
            <p className="font-barlow-condensed text-[9px] tracking-[0.18em] uppercase text-[#576d69] mb-3">
              Live check-ins
            </p>
            <div className="space-y-2 min-h-[112px]">
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.from}
                  initial={{ opacity: 0, x: -10 }}
                  animate={
                    i < visibleMessages
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -10 }
                  }
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex items-start gap-2.5"
                >
                  {/* Avatar */}
                  <div className="w-6 h-6 rounded-full bg-[#40514e] border border-[#576d69]/40 flex items-center justify-center flex-shrink-0">
                    <span className="font-barlow-condensed text-[8px] font-bold text-[#d8c691]/70">
                      {msg.from.split(" ")[1][0]}
                    </span>
                  </div>
                  <div className="flex-1 bg-[#293533] rounded-md px-2.5 py-1.5">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-barlow text-[10px] font-semibold text-[#d8c691]/90">
                        {msg.from}
                      </span>
                      <span className="font-barlow-condensed text-[8px] tracking-wider uppercase text-[#576d69]">
                        {msg.unit}
                      </span>
                    </div>
                    <p className="font-barlow text-[10px] text-[#d8c691]/60">
                      {msg.text}
                    </p>
                  </div>
                  {/* AI-parsed checkmark */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={i < visibleMessages ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                    className="w-4 h-4 rounded-full bg-[#cbb26b]/15 flex items-center justify-center flex-shrink-0 mt-1"
                  >
                    <svg
                      className="w-2.5 h-2.5 text-[#cbb26b]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#40514e]" aria-hidden="true" />

          {/* TRACKED readiness stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={showStats ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-barlow-condensed text-[9px] tracking-[0.18em] uppercase text-[#576d69] mb-3">
              Deployment readiness
            </p>
            <div className="space-y-3">
              {stats.map((stat, i) => (
                <div key={stat.label}>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-barlow text-[10px] text-[#d8c691]/70">
                      {stat.label}
                    </span>
                    <span className="font-barlow-condensed text-xs font-bold text-[#cbb26b]">
                      {stat.value}
                      <span className="text-[#576d69] font-normal">
                        /{stat.total}
                      </span>
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1 bg-[#293533] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: stat.color }}
                      initial={{ width: 0 }}
                      animate={
                        showStats
                          ? { width: `${(stat.value / stat.total) * 100}%` }
                          : { width: 0 }
                      }
                      transition={{
                        duration: 1.2,
                        delay: i * 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Footer timestamp */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5">
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-1 rounded-full bg-[#cbb26b]"
                aria-hidden="true"
              />
              <span className="font-barlow text-[9px] text-[#576d69]">
                AI processing · real-time
              </span>
            </div>
            <span className="font-barlow-condensed text-[9px] tracking-wider text-[#576d69] uppercase">
              TRACKED
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
