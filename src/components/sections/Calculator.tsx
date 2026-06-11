"use client";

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
    <span className="text-[clamp(2.5rem,8vw,5rem)] font-bold tracking-tight text-black drop-shadow-[0_0_30px_rgba(0,0,0,0.15)]">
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
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
      >
        Калькулятор
      </motion.h2>

      <motion.div
        className="mx-auto max-w-3xl border border-black bg-white"
        initial={{ opacity: 0, y: 50, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="border-b border-black bg-bg p-6 font-mono text-sm">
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
        </div>

        <div className="space-y-10 p-8">
          <div>
            <label className="mb-4 block font-mono text-xs tracking-widest text-text-secondary uppercase">
              Шаг 1 — Тип проекта
            </label>
            <div className="flex flex-wrap gap-2">
              {projectTypes.map((type) => (
                <button
                  key={type.id}
                  data-cursor-hover
                  onClick={() => setProjectType(type)}
                  className={`cursor-hover border px-4 py-2 font-mono text-sm transition-colors ${
                    projectType.id === type.id
                      ? "border-accent bg-accent text-white"
                      : "border-black bg-white text-black hover:bg-black hover:text-white"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-4 block font-mono text-xs tracking-widest text-text-secondary uppercase">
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
          </div>

          <div>
            <label className="mb-4 block font-mono text-xs tracking-widest text-text-secondary uppercase">
              Шаг 3 — Дизайн
            </label>
            <div className="flex flex-wrap gap-2">
              {designTiers.map((tier) => (
                <button
                  key={tier.id}
                  data-cursor-hover
                  onClick={() => setDesign(tier)}
                  className={`cursor-hover border px-4 py-2 font-mono text-sm transition-colors ${
                    design.id === tier.id
                      ? "border-accent bg-accent text-white"
                      : "border-black bg-white text-black hover:bg-black hover:text-white"
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-black pt-10 text-center">
            <p className="mb-4 font-mono text-xs tracking-widest text-text-secondary uppercase">
              Ориентировочная стоимость
            </p>
            <div className="flex items-baseline justify-center gap-4">
              <AnimatedPrice value={minPrice} />
              <span className="text-2xl text-text-secondary">—</span>
              <AnimatedPrice value={maxPrice} />
              <span className="text-2xl font-bold text-black">₽</span>
            </div>
            <p className="mt-2 font-mono text-xs text-text-secondary">
              средняя: {midPrice.toLocaleString("ru-RU")} ₽
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
