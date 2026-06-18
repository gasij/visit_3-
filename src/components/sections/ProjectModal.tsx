"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { Project } from "./projects-data";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.button
            type="button"
            className="absolute inset-0 cursor-pointer bg-black/50 backdrop-blur-sm"
            aria-label="Закрыть"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-black bg-white shadow-[0_24px_80px_rgba(0,0,0,0.2)]"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black p-6 sm:p-8">
              <div>
                <p className="font-mono text-sm tracking-widest text-accent uppercase">
                  {project.year} · Проект
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                data-cursor-hover
                onClick={onClose}
                className="cursor-hover shrink-0 border border-black px-4 py-2 font-mono text-sm text-black transition-colors hover:bg-black hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="space-y-8 p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-black px-3 py-1.5 font-mono text-sm text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
                {project.longDescription}
              </p>

              <div>
                <p className="mb-4 font-mono text-sm tracking-widest text-text-secondary uppercase">
                  Что сделали
                </p>
                <ul className="space-y-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 font-mono text-base text-black"
                    >
                      <span className="text-accent">→</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {project.stack && (
                <div>
                  <p className="mb-3 font-mono text-sm tracking-widest text-text-secondary uppercase">
                    Стек
                  </p>
                  <p className="font-mono text-base text-black">{project.stack}</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
