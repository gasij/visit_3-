"use client";

import { useEffect, useState } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
  triggerOnMount?: boolean;
}

export function GlitchText({ text, className = "", triggerOnMount = false }: GlitchTextProps) {
  const [glitching, setGlitching] = useState(triggerOnMount);

  useEffect(() => {
    if (!triggerOnMount) return;
    const t = setTimeout(() => setGlitching(false), 1200);
    return () => clearTimeout(t);
  }, [triggerOnMount]);

  return (
    <span
      className={`glitch-text ${glitching ? "glitching" : ""} ${className}`}
      data-text={text}
      onMouseEnter={() => setGlitching(true)}
      onMouseLeave={() => setGlitching(false)}
    >
      {text}
    </span>
  );
}
