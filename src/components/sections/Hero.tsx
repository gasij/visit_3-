"use client";

import { motion } from "framer-motion";

const LETTERS = ["A", "Q", "U", "M"];

const services = [
  "Веб-платформы",
  "Мобильные приложения",
  "Backend & API",
  "UI/UX дизайн",
];

const fadeUp = {
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

export function Hero() {
  return (
    <section
      data-section="1"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-visible px-6 pt-24 pb-16"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-3">
          {LETTERS.map((char, i) => (
            <motion.span
              key={char}
              className="select-none text-[clamp(3.5rem,14vw,8.5rem)] font-bold leading-none tracking-tighter text-black"
              initial={{ opacity: 0, y: 50, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: i * 0.08, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        <motion.p
          className="mt-6 font-mono text-sm tracking-[0.25em] text-black uppercase sm:text-base"
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.35 }}
        >
          Студия веб-разработки
        </motion.p>

        <motion.p
          className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.45 }}
        >
          Проектируем и создаём цифровые продукты премиум-класса — от лендингов
          до высоконагруженных платформ на Next.js, Go и .NET.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-2"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {services.map((item) => (
            <span
              key={item}
              className="border border-black/20 bg-white px-4 py-2 font-mono text-xs text-black sm:text-sm"
            >
              {item}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          <a
            href="#projects"
            data-cursor-hover
            className="cursor-hover border border-black bg-black px-8 py-3 font-mono text-sm tracking-widest text-white uppercase"
          >
            Проекты
          </a>
          <a
            href="#stack"
            data-cursor-hover
            className="cursor-hover border border-black bg-white px-8 py-3 font-mono text-sm tracking-widest text-black uppercase transition-colors hover:bg-black hover:text-white"
          >
            Стек
          </a>
          <a
            href="#contact"
            data-cursor-hover
            className="cursor-hover border border-black bg-white px-8 py-3 font-mono text-sm tracking-widest text-black uppercase transition-colors hover:bg-black hover:text-white"
          >
            Связаться
          </a>
        </motion.div>
      </div>

      <motion.div
        className="mt-16 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <span className="font-mono text-xs text-text-secondary">SCROLL</span>
        <motion.div
          className="h-10 w-px bg-black/30"
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
