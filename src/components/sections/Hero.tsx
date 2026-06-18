"use client";

import { popIn, staggerContainer } from "@/lib/motion";
import { motion } from "framer-motion";

const LETTERS = ["A", "Q", "U", "M"];

const services = [
  "Веб-платформы",
  "Мобильные приложения",
  "Backend & API",
  "UI/UX дизайн",
];

const fadeUp = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { type: "spring" as const, stiffness: 70, damping: 16 },
};

export function Hero() {
  return (
    <section
      data-section="1"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-visible px-6 pt-24 pb-16"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          className="flex flex-wrap items-center justify-center gap-1 sm:gap-3"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {LETTERS.map((char, i) => (
            <motion.span
              key={char}
              variants={popIn}
              className="select-none text-[clamp(3.5rem,14vw,8.5rem)] font-bold leading-none tracking-tighter text-black"
              whileHover={{ y: -8, rotate: i % 2 === 0 ? -4 : 4, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          className="mt-6 font-mono text-base tracking-[0.25em] text-black uppercase sm:text-lg"
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.4 }}
        >
          Студия веб-разработки
        </motion.p>

        <motion.p
          className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl"
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Проектируем и создаём цифровые продукты премиум-класса — от лендингов
          до высоконагруженных платформ на Next.js, Go и .NET.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-2"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          transition={{ delayChildren: 0.65 }}
        >
          {services.map((item) => (
            <motion.span
              key={item}
              variants={popIn}
              whileHover={{ y: -4, scale: 1.06 }}
              className="border border-black/20 bg-white px-4 py-2 font-mono text-sm text-black sm:text-base"
            >
              {item}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          transition={{ delayChildren: 0.85 }}
        >
          {[
            { href: "#projects", label: "Проекты", primary: true },
            { href: "#stack", label: "Стек", primary: false },
            { href: "#contact", label: "Связаться", primary: false },
          ].map((btn) => (
            <motion.a
              key={btn.href}
              href={btn.href}
              data-cursor-hover
              variants={popIn}
              whileHover={{ y: -5, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`cursor-hover border border-black px-8 py-3 font-mono text-base tracking-widest uppercase ${
                btn.primary
                  ? "bg-black text-white"
                  : "bg-white text-black transition-colors hover:bg-black hover:text-white"
              }`}
            >
              {btn.label}
            </motion.a>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="mt-16 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="font-mono text-sm text-text-secondary">SCROLL</span>
        <motion.div
          className="h-10 w-px bg-black/30"
          animate={{ scaleY: [1, 0.3, 1], y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
