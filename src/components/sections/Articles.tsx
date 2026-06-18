"use client";

import { flyIn, revealHeading, viewport } from "@/lib/motion";
import { motion } from "framer-motion";
import { useState } from "react";

const articles = [
  {
    title: "AI-first студия",
    excerpt:
      "Как мы интегрируем LLM в каждый этап разработки — от проектирования до деплоя.",
    date: "Май 2026",
  },
  {
    title: "Стек 2026",
    excerpt:
      "Next.js 16, R3F, edge-функции и почему это новый стандарт премиум-разработки.",
    date: "Апр 2026",
  },
  {
    title: "Сайт как хаб",
    excerpt: "Одностраничник — не лендинг, а операционная система вашего бренда.",
    date: "Мар 2026",
  },
  {
    title: "WebGL в продакшене",
    excerpt: "60 FPS, GPU-акселерация и как не убить Lighthouse при 3D-эффектах.",
    date: "Фев 2026",
  },
];

function ArticleCard({
  article,
  onHoverStart,
  onHoverEnd,
}: {
  article: (typeof articles)[0];
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className="relative w-[360px] shrink-0 cursor-hover overflow-hidden border border-black bg-white p-8"
      onMouseEnter={() => {
        setHovered(true);
        onHoverStart();
      }}
      onMouseLeave={() => {
        setHovered(false);
        onHoverEnd();
      }}
      whileHover={{ y: -8, scale: 1.02, rotate: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <span className="font-mono text-sm text-text-secondary">{article.date}</span>
      <motion.h3
        className="mt-4 text-3xl font-bold text-black"
        animate={{ x: hovered ? 8 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {article.title}
      </motion.h3>
      <motion.div
        className="absolute inset-0 flex items-end bg-black p-8"
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: hovered ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-base leading-relaxed text-white">
          {article.excerpt}
        </p>
      </motion.div>
    </motion.article>
  );
}

export function Articles() {
  const [paused, setPaused] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);

  const handleHoverStart = () => {
    setHoverCount((c) => c + 1);
    setPaused(true);
  };

  const handleHoverEnd = () => {
    setHoverCount((c) => {
      const next = Math.max(0, c - 1);
      if (next === 0) setPaused(false);
      return next;
    });
  };

  const looped = [...articles, ...articles];

  return (
    <section data-section="5" className="relative overflow-hidden py-32">
      <motion.h2
        className="section-heading mb-16 px-6"
        variants={revealHeading}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        Статьи
      </motion.h2>

      <motion.div
        className="relative overflow-hidden"
        variants={flyIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <div
          className={`articles-marquee flex w-max gap-6 px-6 ${paused ? "articles-marquee--paused" : ""}`}
        >
          {looped.map((article, i) => (
            <ArticleCard
              key={`${article.title}-${i}`}
              article={article}
              onHoverStart={handleHoverStart}
              onHoverEnd={handleHoverEnd}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
