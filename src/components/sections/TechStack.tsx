"use client";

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
        className="font-mono text-xs tracking-widest text-accent uppercase"
        initial={{ y: 16 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        Технологии
      </motion.p>

      <motion.h2
        className="section-heading mt-4 mb-6 -ml-2"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
      >
        Стек
      </motion.h2>

      <motion.p
        className="mb-12 max-w-xl font-mono text-sm text-text-secondary"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Инструменты, на которых мы строим продукты — от интерфейса до инфраструктуры.
      </motion.p>

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-2 border-b border-black/10 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              data-cursor-hover
              onClick={() => setActiveTab(tab.id)}
              className={`stack-tab cursor-hover border px-5 py-2.5 font-mono text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-black bg-black text-white"
                  : "border-black/20 bg-white text-black hover:border-black"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-10"
          >
            <div className="mb-8 border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-bold text-black sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-2 font-mono text-sm text-text-secondary">
                {current.description}
              </p>
            </div>

            <div className="stack-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {current.items.map((item, i) => (
                <motion.article
                  key={item.name}
                  className="group border border-black bg-white p-6 text-left transition-shadow hover:shadow-[0_8px_30px_rgba(0,71,171,0.12)]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                >
                  <span className="font-mono text-[10px] tracking-widest text-accent uppercase">
                    {current.label}
                  </span>
                  <h4 className="mt-2 text-xl font-bold text-black group-hover:text-accent">
                    {item.name}
                  </h4>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-text-secondary">
                    {item.desc}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
