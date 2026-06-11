"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function ScrollNoiseTransition() {
  const [active, setActive] = useState(false);
  const lastSection = useRef(0);
  const cooldown = useRef(false);

  useEffect(() => {
    const sections = document.querySelectorAll("[data-section]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.55) return;

          const idx = Number(entry.target.getAttribute("data-section"));
          if (idx === lastSection.current || cooldown.current) return;
          if (lastSection.current === 0) {
            lastSection.current = idx;
            return;
          }

          lastSection.current = idx;
          cooldown.current = true;
          setActive(true);
          setTimeout(() => setActive(false), 220);
          setTimeout(() => {
            cooldown.current = false;
          }, 1200);
        });
      },
      { threshold: [0.55, 0.7] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[200] bg-white/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          aria-hidden
        />
      )}
    </AnimatePresence>
  );
}
