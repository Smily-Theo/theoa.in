"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SESSION_KEY = "theo-portfolio-intro-seen";
const NAME_LETTERS = ["T", "H", "E", "O", " ", "A"];

export function IntroAnimation() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [scene, setScene] = useState<"dot" | "name" | "exit">("dot");

  useEffect(() => {
    if (prefersReducedMotion) return;

    try {
      const seen = sessionStorage.getItem(SESSION_KEY);
      if (seen) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // If sessionStorage is unavailable, still play safely once
    }

    const t0 = window.setTimeout(() => setVisible(true), 0);
    const t1 = window.setTimeout(() => setScene("name"), 450);
    const t2 = window.setTimeout(() => setScene("exit"), 1900);
    const t3 = window.setTimeout(() => setVisible(false), 2450);

    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [prefersReducedMotion]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    setScene("exit");
    window.setTimeout(() => setVisible(false), 180);
  };

  if (!visible || prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="Portfolio introduction"
          initial={{ opacity: 1 }}
          animate={{ opacity: scene === "exit" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-[var(--intro-bg)] select-none ${
            scene === "exit" ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          {/* Scene 1: Pulsing center dot */}
          {scene === "dot" ? (
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{
                scale: [0.8, 1.35, 0.95, 1.15],
                opacity: [0.4, 1, 0.75, 1],
              }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="h-2.5 w-2.5 rounded-full bg-text-primary"
            />
          ) : null}

          {/* Scene 2 & 3: Letters assemble into THEO A and settle into hero */}
          {scene === "name" || scene === "exit" ? (
            <motion.div
              animate={
                scene === "exit"
                  ? { y: -24, scale: 0.96, opacity: 0 }
                  : { y: 0, scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center px-4 text-center"
            >
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="mb-3 font-mono text-[11px] uppercase tracking-[0.26em] text-text-secondary"
              >
                Welcome to my portfolio
              </motion.span>
              <div className="flex items-center gap-1.5 sm:gap-3">
                {NAME_LETTERS.map((char, idx) => (
                  <motion.span
                    key={`name-${idx}`}
                    initial={{
                      opacity: 0,
                      y: idx % 2 === 0 ? -24 : 24,
                      x: (idx - 2.5) * 14,
                      rotate: idx % 2 === 0 ? -7 : 7,
                      scale: 0.65,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      x: 0,
                      rotate: 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-[0.06em] text-text-primary"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ) : null}

          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            aria-label="Skip introduction"
            className="fixed bottom-6 right-6 z-[101] rounded-sm border border-border bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary transition-colors duration-200 hover:border-accent/60 hover:text-text-primary cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
