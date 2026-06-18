"use client";

import { alternateFly, flyIn, revealHeading, staggerContainer, viewport } from "@/lib/motion";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ProjectModal } from "./ProjectModal";
import {
  featuredProjects,
  moreProjects,
  type Project,
} from "./projects-data";

function ProjectCardIcon({ project }: { project: Project }) {
  if (project.iconType === "terminal") {
    return (
      <div className="mb-6 rounded border border-black/10 bg-bg p-4">
        <div className="font-mono text-sm leading-tight text-black">
          <span className="text-text-secondary">{">"}</span> go run main.go
          <br />
          <span className="text-accent">✓</span> server:8080
        </div>
      </div>
    );
  }

  if (project.japanese) {
    return (
      <div className="mb-6 text-4xl font-bold tracking-widest text-black">仮名</div>
    );
  }

  if (project.accent) {
    return (
      <div className="mb-6 inline-block border border-black/10 bg-bg px-4 py-3 font-mono text-2xl font-bold tracking-widest text-accent">
        {project.accent}
      </div>
    );
  }

  if (project.iconType === "code") {
    return (
      <div className="mb-6 rounded border border-black/10 bg-bg p-4 font-mono text-sm text-black">
        <span className="text-accent">{"{ }"}</span> api/v1
      </div>
    );
  }

  if (project.iconType === "shop") {
    return (
      <div className="mb-6 rounded border border-black/10 bg-bg p-4 font-mono text-sm text-black">
        cart.items <span className="text-accent">= 12</span>
      </div>
    );
  }

  if (project.iconType === "data") {
    return (
      <div className="mb-6 rounded border border-black/10 bg-bg p-4 font-mono text-sm text-black">
        metrics <span className="text-accent">↑ 24%</span>
      </div>
    );
  }

  return null;
}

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
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={`gpu ${className}`}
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

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <TiltCard className="cursor-hover">
      <motion.button
        type="button"
        data-cursor-hover
        onClick={onOpen}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative w-full overflow-hidden border border-black bg-white p-8 text-left transition-shadow duration-300"
        animate={{
          boxShadow: hovered
            ? "0 20px 60px rgba(0, 71, 171, 0.25), 0 0 0 1px rgba(0,71,171,0.1)"
            : "0 4px 20px rgba(0,0,0,0.04)",
        }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0 flex-1">
            <ProjectCardIcon project={project} />
            <h3 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-2 font-mono text-sm text-text-secondary">{project.year}</p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-end gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-black px-3 py-1.5 font-mono text-sm text-black"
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
          <p className="line-clamp-2 font-mono text-base text-white">{project.description}</p>
          <p className="mt-2 font-mono text-sm text-white/60">Нажмите, чтобы открыть →</p>
        </motion.div>
      </motion.button>
    </TiltCard>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" data-section="3" className="relative px-6 py-32">
      <motion.h2
        className="section-heading mb-20 -ml-2"
        variants={revealHeading}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        Проекты
      </motion.h2>

      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {featuredProjects.map((p, i) => (
          <motion.div key={p.name} variants={alternateFly(i)}>
            <ProjectCard project={p} onOpen={() => setSelected(p)} />
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {showMore && (
          <motion.div
            className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {moreProjects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <ProjectCard project={p} onOpen={() => setSelected(p)} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="mt-16 flex justify-center"
        variants={flyIn}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.button
          type="button"
          data-cursor-hover
          onClick={() => setShowMore((v) => !v)}
          className="group relative cursor-hover overflow-hidden border border-black bg-white px-10 py-4 font-mono text-base tracking-widest text-black uppercase transition-colors hover:bg-black hover:text-white"
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <span className="relative z-10">
            {showMore ? "Свернуть" : `Остальные проекты (${moreProjects.length})`}
          </span>
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-accent to-accent-electric opacity-0"
            whileHover={{ opacity: 0.15, x: ["-100%", "100%"] }}
            transition={{ duration: 0.6 }}
          />
        </motion.button>
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
