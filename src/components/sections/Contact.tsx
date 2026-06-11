"use client";

import { motion } from "framer-motion";
import { useState } from "react";

function ParticleBurst({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute top-1/2 left-1/2 h-1 w-1 rounded-full bg-accent-electric"
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200,
            opacity: 0,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

const socials = [
  {
    name: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://telegram.org",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

export function Contact() {
  const [burst, setBurst] = useState(false);
  const [warming, setWarming] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWarming(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("submit failed");

      setBurst(true);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setBurst(false), 1000);
    } catch {
      setStatus("error");
    } finally {
      setWarming(false);
    }
  };

  return (
    <section id="contact" data-section="8" className="relative px-6 py-32">
      <motion.h2
        className="section-heading mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
      >
        Связь
      </motion.h2>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mb-24 max-w-2xl space-y-6"
      >
        <motion.div
          className="group relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, delay: 0 }}
        >
          <div className="absolute -inset-px border border-black opacity-30 transition-opacity group-focus-within:opacity-100 group-hover:opacity-60" />
          <input
            type="text"
            name="name"
            placeholder="Имя"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="relative w-full border-0 bg-white/80 px-6 py-4 font-mono text-sm text-black placeholder:text-text-secondary/50 backdrop-blur-sm outline-none"
          />
        </motion.div>

        <motion.div
          className="group relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          <div className="absolute -inset-px border border-black opacity-30 transition-opacity group-focus-within:opacity-100 group-hover:opacity-60" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="relative w-full border-0 bg-white/80 px-6 py-4 font-mono text-sm text-black placeholder:text-text-secondary/50 backdrop-blur-sm outline-none"
          />
        </motion.div>

        <motion.div
          className="group relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, delay: 0.24 }}
        >
          <div className="absolute -inset-px border border-black opacity-30 transition-opacity group-focus-within:opacity-100 group-hover:opacity-60" />
          <textarea
            name="message"
            placeholder="Сообщение"
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="relative w-full resize-none border-0 bg-white/80 px-6 py-4 font-mono text-sm text-black placeholder:text-text-secondary/50 backdrop-blur-sm outline-none"
          />
        </motion.div>

        {status === "success" && (
          <p className="font-mono text-sm text-accent">
            Заявка отправлена — мы свяжемся с вами.
          </p>
        )}
        {status === "error" && (
          <p className="font-mono text-sm text-red-600">
            Ошибка отправки. Попробуйте ещё раз.
          </p>
        )}

        <motion.div
          className="contact-submit relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, delay: 0.36 }}
        >
          <ParticleBurst active={burst} />
          <motion.button
            type="submit"
            disabled={warming}
            data-cursor-hover
            className="relative w-full cursor-hover overflow-hidden border border-black bg-white py-5 font-mono text-sm tracking-[0.3em] text-black uppercase disabled:opacity-60"
            animate={{
              backgroundColor: warming ? "#000000" : "#ffffff",
              color: warming ? "#ffffff" : "#000000",
            }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            {warming ? "ОТПРАВКА..." : "ОТПРАВИТЬ"}
          </motion.button>
        </motion.div>
      </form>

      <footer className="border-t border-black/10 pt-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <p className="text-2xl font-bold tracking-tight text-black">AQUM</p>
            <p className="mt-1 font-mono text-xs text-text-secondary">
              © 2026 · Студия веб-разработки
            </p>
          </div>

          <div className="flex gap-6">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="cursor-hover text-black transition-colors hover:text-accent"
                aria-label={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}
