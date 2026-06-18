"use client";

import {
  fadeUp,
  flyIn,
  popIn,
  revealHeading,
  scaleIn,
  slideLeft,
  staggerContainer,
  viewport,
} from "@/lib/motion";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

type TabId = "frontend" | "backend" | "database" | "devops" | "mobile";

interface TechItem {
  name: string;
  desc: string;
}

interface Tab {
  id: TabId;
  label: string;
  title: string;
  description: string;
  items: TechItem[];
}

const tabs: Tab[] = [
  {
    id: "frontend",
    label: "Frontend",
    title: "Интерфейсы",
    description: "Быстрые, интерактивные и визуально точные веб-интерфейсы.",
    items: [
      { name: "React", desc: "Компонентная архитектура, экосистема, SPA/SSR." },
      { name: "Next.js", desc: "App Router, Server Components, edge-рендеринг." },
      { name: "TypeScript", desc: "Строгая типизация и масштабируемый код." },
      { name: "Tailwind CSS", desc: "Дизайн-системы и utility-first стили." },
      { name: "Framer Motion", desc: "Плавные анимации и микроинтеракции." },
      { name: "Three.js / R3F", desc: "WebGL-сцены и 3D в браузере." },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    title: "Серверная логика",
    description: "API, микросервисы и бизнес-логика под нагрузку.",
    items: [
      { name: "Go", desc: "Высокая производительность и конкурентность." },
      { name: "Gin", desc: "Лёгкий HTTP-фреймворк для Go-сервисов." },
      { name: ".NET", desc: "Enterprise API, микросервисы, надёжность." },
      { name: "Node.js", desc: "Full-stack JavaScript и быстрый прототипинг." },
      { name: "REST / GraphQL", desc: "Гибкие контракты для клиентов и интеграций." },
    ],
  },
  {
    id: "database",
    label: "Database",
    title: "Данные",
    description: "Хранение, запросы и отказоустойчивость данных.",
    items: [
      { name: "PostgreSQL", desc: "Реляционные данные, сложные запросы, ACID." },
      { name: "Redis", desc: "Кэш, очереди, сессии в реальном времени." },
      { name: "Prisma / EF", desc: "ORM-слой и миграции схем." },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    title: "Инфраструктура",
    description: "Деплой, контейнеризация и CI/CD пайплайны.",
    items: [
      { name: "Docker", desc: "Контейнеризация и изолированные окружения." },
      { name: "GitHub Actions", desc: "Автоматизация сборки и тестов." },
      { name: "Nginx", desc: "Проксирование, SSL, балансировка." },
      { name: "Linux / VPS", desc: "Продакшен-серверы и мониторинг." },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    title: "Мобильная разработка",
    description: "Кроссплатформенные и нативные приложения.",
    items: [
      { name: "React Native", desc: "Один код — iOS и Android." },
      { name: "iOS", desc: "Нативные модули и App Store релизы." },
      { name: "TypeScript", desc: "Общая типизация с веб-клиентом." },
    ],
  },
];

export function TechStack() {
  const [activeTab, setActiveTab] = useState<TabId>("frontend");
  const current = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="stack" data-section="4" className="relative px-6 py-32">
      <motion.p
        className="font-mono text-sm tracking-widest text-accent uppercase"
        variants={slideLeft}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        Технологии
      </motion.p>

      <motion.h2
        className="section-heading mt-4 mb-6 -ml-2"
        variants={revealHeading}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        Стек
      </motion.h2>

      <motion.p
        className="mb-12 max-w-xl font-mono text-base text-text-secondary"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        Инструменты, на которых мы строим продукты — от интерфейса до инфраструктуры.
      </motion.p>

      <div className="mx-auto max-w-6xl">
        <motion.div
          className="flex flex-wrap gap-2 border-b border-black/10 pb-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {tabs.map((tab, i) => (
            <motion.button
              key={tab.id}
              data-cursor-hover
              onClick={() => setActiveTab(tab.id)}
              variants={popIn}
              custom={i}
              whileHover={{ y: -3, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`stack-tab cursor-hover border px-5 py-3 font-mono text-base transition-colors ${
                activeTab === tab.id
                  ? "border-black bg-black text-white"
                  : "border-black/20 bg-white text-black hover:border-black"
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 40, rotateX: -8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -30, rotateX: 8 }}
            transition={{ type: "spring", stiffness: 80, damping: 18 }}
            className="mt-10"
            style={{ transformPerspective: 800 }}
          >
            <motion.div
              className="mb-8 border-l-2 border-accent pl-6"
              variants={flyIn}
              initial="hidden"
              animate="visible"
            >
              <h3 className="text-3xl font-bold text-black sm:text-4xl">
                {current.title}
              </h3>
              <p className="mt-2 font-mono text-base text-text-secondary">
                {current.description}
              </p>
            </motion.div>

            <motion.div
              className="stack-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {current.items.map((item, i) => (
                <motion.article
                  key={item.name}
                  variants={scaleIn}
                  custom={i}
                  whileHover={{ y: -6, scale: 1.03, rotate: i % 2 === 0 ? 1 : -1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group border border-black bg-white p-6 text-left transition-shadow hover:shadow-[0_8px_30px_rgba(0,71,171,0.12)]"
                >
                  <span className="font-mono text-sm tracking-widest text-accent uppercase">
                    {current.label}
                  </span>
                  <h4 className="mt-2 text-2xl font-bold text-black group-hover:text-accent">
                    {item.name}
                  </h4>
                  <p className="mt-2 font-mono text-sm leading-relaxed text-text-secondary">
                    {item.desc}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
