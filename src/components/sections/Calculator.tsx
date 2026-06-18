"use client";

import {
  fadeUp,
  flyIn,
  revealHeading,
  scaleIn,
  staggerContainer,
  viewport,
} from "@/lib/motion";
import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const projectTypes = [
  { id: "landing", label: "Лендинг", base: 80000 },
  { id: "corporate", label: "Корпоративный", base: 150000 },
  { id: "platform", label: "Платформа", base: 250000 },
  { id: "ecommerce", label: "E-commerce", base: 200000 },
];

const designTiers = [
  { id: "ui", label: "UI-система", mult: 1 },
  { id: "custom", label: "Индивидуальный", mult: 1.3 },
  { id: "premium", label: "Премиум", mult: 1.6 },
];

function AnimatedPrice({ value }: { value: number }) {
  const spring = useSpring(value, { stiffness: 80, damping: 20 });
  const display = useTransform(spring, (v) =>
    Math.round(v).toLocaleString("ru-RU")
  );
  const [text, setText] = useState("170 000");

  useEffect(() => {
    spring.set(value);
    const unsub = display.on("change", (v) => setText(v));
    return unsub;
  }, [value, spring, display]);

  return (
    <span className="text-[clamp(2.75rem,9vw,5.5rem)] font-bold tracking-tight text-black drop-shadow-[0_0_30px_rgba(0,0,0,0.15)]">
      {text}
    </span>
  );
}

export function Calculator() {
  const [projectType, setProjectType] = useState(projectTypes[1]);
  const [pages, setPages] = useState(5);
  const [design, setDesign] = useState(designTiers[1]);

  const minPrice = Math.round(
    (projectType.base + pages * 12000) * design.mult * 0.9
  );
  const maxPrice = Math.round(
    (projectType.base + pages * 18000) * design.mult * 1.1
  );
  const midPrice = Math.round((minPrice + maxPrice) / 2);

  const fillPercent = ((pages - 1) / 19) * 100;

  return (
    <section data-section="7" className="relative px-6 py-32">
      <motion.h2
        className="section-heading mb-16"
        variants={revealHeading}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        Калькулятор
      </motion.h2>

      <motion.div
        className="mx-auto max-w-3xl border border-black bg-white"
        variants={flyIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.div
          className="border-b border-black bg-bg p-6 font-mono text-base"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <span className="text-accent">const</span>{" "}
          <span className="text-black">estimate</span>{" "}
          <span className="text-text-secondary">=</span>{" "}
          <span className="text-accent">await</span>{" "}
          <span className="text-black">calculate</span>
          <span className="text-text-secondary">({"{"}</span>
          <br />
          <span className="ml-4 text-text-secondary">
            type: <span className="text-black">&quot;{projectType.id}&quot;</span>,
          </span>
          <br />
          <span className="ml-4 text-text-secondary">
            pages: <span className="text-black">{pages}</span>,
          </span>
          <br />
          <span className="ml-4 text-text-secondary">
            design: <span className="text-black">&quot;{design.id}&quot;</span>
          </span>
          <br />
          <span className="text-text-secondary">{"})"}</span>
        </motion.div>

        <motion.div
          className="space-y-10 p-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={scaleIn}>
            <label className="mb-4 block font-mono text-sm tracking-widest text-text-secondary uppercase">
              Шаг 1 — Тип проекта
            </label>
            <div className="flex flex-wrap gap-2">
              {projectTypes.map((type) => (
                <motion.button
                  key={type.id}
                  data-cursor-hover
                  onClick={() => setProjectType(type)}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`cursor-hover border px-5 py-2.5 font-mono text-base transition-colors ${
                    projectType.id === type.id
                      ? "border-accent bg-accent text-white"
                      : "border-black bg-white text-black hover:bg-black hover:text-white"
                  }`}
                >
                  {type.label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div variants={scaleIn}>
            <label className="mb-4 block font-mono text-sm tracking-widest text-text-secondary uppercase">
              Шаг 2 — Страниц / Разделов: {pages}
            </label>
            <div className="relative">
              <div
                className="absolute top-1/2 left-0 h-0.5 -translate-y-1/2 bg-gradient-to-r from-accent to-accent-electric transition-all"
                style={{ width: `${fillPercent}%` }}
              />
              <input
                type="range"
                min={1}
                max={20}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="slider-track relative z-10"
              />
            </div>
          </motion.div>

          <motion.div variants={scaleIn}>
            <label className="mb-4 block font-mono text-sm tracking-widest text-text-secondary uppercase">
              Шаг 3 — Дизайн
            </label>
            <div className="flex flex-wrap gap-2">
              {designTiers.map((tier) => (
                <motion.button
                  key={tier.id}
                  data-cursor-hover
                  onClick={() => setDesign(tier)}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`cursor-hover border px-5 py-2.5 font-mono text-base transition-colors ${
                    design.id === tier.id
                      ? "border-accent bg-accent text-white"
                      : "border-black bg-white text-black hover:bg-black hover:text-white"
                  }`}
                >
                  {tier.label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="border-t border-black pt-10 text-center"
            variants={flyIn}
          >
            <p className="mb-4 font-mono text-sm tracking-widest text-text-secondary uppercase">
              Ориентировочная стоимость
            </p>
            <div className="flex items-baseline justify-center gap-4">
              <AnimatedPrice value={minPrice} />
              <span className="text-3xl text-text-secondary">—</span>
              <AnimatedPrice value={maxPrice} />
              <span className="text-3xl font-bold text-black">₽</span>
            </div>
            <p className="mt-2 font-mono text-sm text-text-secondary">
              средняя: {midPrice.toLocaleString("ru-RU")} ₽
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
