"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    name: "GOStat",
    description:
      "Высоконагруженная аналитическая платформа на Go с real-time метриками и распределённой архитектурой.",
    tags: ["Golang", "TypeScript", "Gin"],
    icon: (
      <div className="font-mono text-xs leading-tight text-black">
        <span className="text-text-secondary">{">"}</span> go run main.go
        <br />
        <span className="text-accent">✓</span> server:8080
      </div>
    ),
  },
  {
    name: "Kana Master",
    description:
      "Мобильное приложение для изучения японской письменности с адаптивным AI-репетитором.",
    tags: ["ReactNative", "iOS"],
    kana: ["カ", "ナ", "あ", "い", "ウ", "エ"],
    japanese: true,
  },
];

function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={`gpu cursor-hover ${className}`}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <TiltCard>
      <motion.article
        className="relative overflow-hidden border border-black bg-white p-8 transition-shadow duration-300"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={{
          boxShadow: hovered
            ? "0 20px 60px rgba(0, 71, 171, 0.25), 0 0 0 1px rgba(0,71,171,0.1)"
            : "0 4px 20px rgba(0,0,0,0.04)",
        }}
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            {project.icon && (
              <div className="mb-6 rounded border border-black/10 bg-bg p-4">
                {project.icon}
              </div>
            )}
            {project.japanese && (
              <div className="mb-6 text-4xl font-bold tracking-widest text-black">
                仮名
              </div>
            )}
            <h3 className="text-3xl font-bold tracking-tight text-black">
              {project.name}
            </h3>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-black px-3 py-1 font-mono text-xs text-black"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {project.kana && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-4 overflow-hidden">
            {project.kana.map((k, i) => (
              <motion.span
                key={k}
                className="text-5xl font-bold text-black"
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: hovered ? 0.15 : 0,
                  y: hovered ? 0 : 20,
                }}
                transition={{ delay: i * 0.05 }}
              >
                {k}
              </motion.span>
            ))}
          </div>
        )}

        <motion.div
          className="absolute right-0 bottom-0 left-0 border-t border-black bg-black p-4"
          initial={{ y: "100%" }}
          animate={{ y: hovered ? "0%" : "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <p className="font-mono text-sm text-white">{project.description}</p>
        </motion.div>
      </motion.article>
    </TiltCard>
  );
}

export function Projects() {
  return (
    <section id="projects" data-section="3" className="relative px-6 py-32">
      <motion.h2
        className="section-heading mb-20 -ml-2"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        Проекты
      </motion.h2>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-16 flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <button
          data-cursor-hover
          className="group relative cursor-hover overflow-hidden border border-black bg-white px-10 py-4 font-mono text-sm tracking-widest text-black uppercase transition-colors hover:bg-black hover:text-white"
        >
          <span className="relative z-10">Остальные проекты</span>
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-accent to-accent-electric opacity-0"
            whileHover={{ opacity: 0.15, x: ["-100%", "100%"] }}
            transition={{ duration: 0.6 }}
          />
        </button>
      </motion.div>
    </section>
  );
}
