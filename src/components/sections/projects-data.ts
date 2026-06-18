export interface Project {
  name: string;
  description: string;
  longDescription: string;
  features: string[];
  stack?: string;
  year: string;
  tags: string[];
  featured?: boolean;
  kana?: string[];
  japanese?: boolean;
  iconType?: "terminal" | "code" | "shop" | "data";
  accent?: string;
}

export const projects: Project[] = [
  {
    name: "GOStat",
    description:
      "Высоконагруженная аналитическая платформа на Go с real-time метриками и распределённой архитектурой.",
    longDescription:
      "GOStat — аналитическая платформа для мониторинга метрик в реальном времени. Сервис обрабатывает потоки событий, агрегирует данные и отдаёт дашборды с минимальной задержкой.",
    features: [
      "Real-time сбор и агрегация метрик",
      "Микросервисная архитектура на Go",
      "REST API и админ-панель на TypeScript",
      "Горизонтальное масштабирование под нагрузку",
    ],
    stack: "Go, Gin, TypeScript, PostgreSQL, Redis, Docker",
    year: "2025",
    tags: ["Golang", "TypeScript", "Gin"],
    featured: true,
    iconType: "terminal",
  },
  {
    name: "Kana Master",
    description:
      "Мобильное приложение для изучения японской письменности с адаптивным AI-репетитором.",
    longDescription:
      "Kana Master помогает освоить хирагану и катакану через короткие ежедневные сессии. AI подстраивает сложность под прогресс пользователя и фокусируется на слабых местах.",
    features: [
      "Адаптивные уроки с AI-репетитором",
      "Интервальное повторение (SRS)",
      "Нативный UX для iOS",
      "Офлайн-режим и синхронизация прогресса",
    ],
    stack: "React Native, TypeScript, iOS, Node.js",
    year: "2025",
    tags: ["ReactNative", "iOS"],
    featured: true,
    kana: ["カ", "ナ", "あ", "い", "ウ", "エ"],
    japanese: true,
  },
  {
    name: "FinFlow",
    description:
      "Финтех-дашборд для учёта транзакций, отчётов и прогнозов cash flow в одном интерфейсе.",
    longDescription:
      "FinFlow — B2B-платформа для финансовых команд. Консолидирует данные из банков и ERP, строит прогнозы и автоматизирует ежемесячную отчётность.",
    features: [
      "Импорт транзакций из банков и 1С",
      "Дашборды и прогноз cash flow",
      "Ролевая модель доступа",
      "Экспорт отчётов в PDF и Excel",
    ],
    stack: "Next.js, .NET, PostgreSQL, Chart.js",
    year: "2024",
    tags: ["Next.js", ".NET", "Fintech"],
    iconType: "data",
    accent: "₽",
  },
  {
    name: "MerchHub",
    description:
      "E-commerce платформа с каталогом, корзиной, оплатой и админкой для брендов одежды.",
    longDescription:
      "MerchHub — готовое решение для fashion-брендов: витрина, фильтры, промокоды, интеграция с доставкой и CRM. Админка для управления коллекциями и заказами.",
    features: [
      "Каталог с фильтрами и поиском",
      "Оплата и статусы заказов",
      "Админ-панель для контента",
      "Интеграция со службами доставки",
    ],
    stack: "Next.js, Stripe, Directus, Tailwind",
    year: "2024",
    tags: ["E-commerce", "Next.js", "CMS"],
    iconType: "shop",
    accent: "SHOP",
  },
  {
    name: "AQUM CRM",
    description:
      "Внутренняя CRM для лидов, сделок и клиентов с воронкой продаж и интеграцией с сайтом.",
    longDescription:
      "CRM-система студии AQUM: приём заявок с лендинга, карточки клиентов, этапы сделок, напоминания и аналитика по конверсии. Развёрнута на Directus с кастомными коллекциями.",
    features: [
      "Приём лидов с формы сайта",
      "Воронка: лид → сделка → клиент",
      "Карточки компаний и контактов",
      "Docker-деплой и REST API",
    ],
    stack: "Directus, PostgreSQL, Next.js, Docker",
    year: "2026",
    tags: ["Directus", "CRM", "API"],
    iconType: "code",
    accent: "CRM",
  },
  {
    name: "Pulse Analytics",
    description:
      "Маркетинговая аналитика: UTM, конверсии, A/B-тесты и отчёты для performance-команд.",
    longDescription:
      "Pulse собирает события с лендингов и рекламных кампаний, строит воронки и сравнивает креативы. Лёгкий скрипт-трекер и понятные дашборды для маркетологов.",
    features: [
      "Трекинг событий и UTM-меток",
      "Воронки и когортный анализ",
      "A/B-тесты лендингов",
      "Еженедельные email-отчёты",
    ],
    stack: "Go, ClickHouse, React, Redis",
    year: "2025",
    tags: ["Analytics", "Go", "React"],
    iconType: "data",
    accent: "↑",
  },
  {
    name: "Vault Docs",
    description:
      "Платформа документации с версионированием, поиском и доступом по ролям для команд.",
    longDescription:
      "Vault Docs — внутренний wiki для разработчиков и менеджеров. Markdown-редактор, история изменений, полнотекстовый поиск и SSO-авторизация.",
    features: [
      "Markdown-редактор с превью",
      "Версионирование страниц",
      "Полнотекстовый поиск",
      "Права доступа по ролям",
    ],
    stack: "Next.js, TypeScript, Meilisearch, PostgreSQL",
    year: "2024",
    tags: ["Docs", "Next.js", "SSO"],
    iconType: "code",
    accent: "DOC",
  },
  {
    name: "TaskForge",
    description:
      "Канбан и трекер задач для продуктовых команд с таймлайном и интеграцией GitHub.",
    longDescription:
      "TaskForge объединяет задачи, спринты и релизы. Синхронизация с GitHub Issues, burn-down charts и уведомления в Telegram для команды.",
    features: [
      "Канбан-доски и спринты",
      "Синхронизация с GitHub",
      "Burn-down и velocity-отчёты",
      "Уведомления в Telegram",
    ],
    stack: "React, Node.js, PostgreSQL, WebSockets",
    year: "2023",
    tags: ["Kanban", "React", "API"],
    iconType: "terminal",
    accent: "TASK",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
