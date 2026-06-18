"use client";

import { alternateFly, revealHeading, slideLeft, staggerContainer, viewport } from "@/lib/motion";
import { motion } from "framer-motion";

const services = [
  {
    title: "Веб-платформы",
    code: "platform",
    description:
      "Корпоративные сайты, SaaS, личные кабинеты и админ-панели с высокой производительностью.",
    stack: ["Next.js", "React", "TypeScript"],
  },
  {
    title: "Backend & API",
    code: "backend",
    description:
      "Микросервисы, REST/GraphQL API, интеграции и архитектура под нагрузку.",
    stack: ["Go", ".NET", "PostgreSQL"],
  },
  {
    title: "Мобильная разработка",
    code: "mobile",
    description:
      "Кроссплатформенные и нативные приложения с единой бизнес-логикой.",
    stack: ["React Native", "iOS", "TypeScript"],
  },
  {
    title: "UI/UX & 3D",
    code: "design",
    description:
      "Премиальный интерфейс, WebGL-сцены, анимации и дизайн-системы.",
    stack: ["Figma", "R3F", "Framer Motion"],
  },
];

export function Services() {
  return (
    <section id="services" data-section="2" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.p
          className="font-mono text-sm tracking-widest text-accent uppercase"
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          Чем мы занимаемся
        </motion.p>

        <motion.h2
          className="mt-4 text-5xl font-bold tracking-tight text-black sm:text-6xl lg:text-7xl"
          variants={revealHeading}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          Создаём цифровые
          <br />
          продукты под ключ
        </motion.h2>

        <motion.div
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {services.map((service, i) => (
            <motion.article
              key={service.code}
              variants={alternateFly(i)}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group border border-black bg-white p-8 transition-shadow hover:shadow-[0_12px_40px_rgba(0,71,171,0.12)]"
            >
              <span className="font-mono text-sm text-text-secondary">
                {">"} {service.code}()
              </span>
              <h3 className="mt-4 text-3xl font-bold text-black">
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                {service.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.stack.map((tag) => (
                  <span
                    key={tag}
                    className="border border-black/15 px-2.5 py-1.5 font-mono text-sm text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
