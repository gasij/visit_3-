"use client";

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
          className="font-mono text-xs tracking-widest text-accent uppercase"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Чем мы занимаемся
        </motion.p>
        <motion.h2
          className="mt-4 text-4xl font-bold tracking-tight text-black sm:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Создаём цифровые
          <br />
          продукты под ключ
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service, i) => (
            <motion.article
              key={service.code}
              className="group border border-black bg-white p-8 transition-shadow hover:shadow-[0_12px_40px_rgba(0,71,171,0.12)]"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-mono text-xs text-text-secondary">
                {">"} {service.code}()
              </span>
              <h3 className="mt-4 text-2xl font-bold text-black">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {service.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.stack.map((tag) => (
                  <span
                    key={tag}
                    className="border border-black/15 px-2 py-1 font-mono text-[11px] text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
