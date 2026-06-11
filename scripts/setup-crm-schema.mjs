#!/usr/bin/env node

import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.env.DIRECTUS_URL || "http://localhost:8055";
const EMAIL = process.env.DIRECTUS_ADMIN_EMAIL || "admin@aqum.dev";
const PASSWORD = process.env.DIRECTUS_ADMIN_PASSWORD || "aqum_admin_2026";

function run(cmd) {
  return execSync(cmd, { cwd: ROOT, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
}

function checkDocker() {
  try {
    run("docker info");
  } catch {
    console.error("\n❌ Docker не запущен.");
    console.error("   Откройте Docker Desktop и повторите:\n   npm run crm:up\n");
    process.exit(1);
  }
}

function checkContainers() {
  try {
    const out = run("docker compose ps --status running --services");
    const services = out.trim().split("\n").filter(Boolean);
    if (!services.includes("directus")) {
      console.error("\n❌ Контейнер Directus не запущен.");
      console.error("   Сначала выполните:\n   npm run crm:up\n");
      console.error("   Если образы ещё качаются — дождитесь окончания и повторите:\n   npm run crm:schema\n");
      process.exit(1);
    }
  } catch {
    console.error("\n❌ Не удалось проверить контейнеры. Запустите:\n   npm run crm:up\n");
    process.exit(1);
  }
}

async function request(pathname, options = {}, token) {
  const res = await fetch(`${BASE}${pathname}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${options.method || "GET"} ${pathname} → ${res.status}: ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

async function waitForDirectus() {
  console.log(`Ожидание Directus на ${BASE} ...`);

  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`${BASE}/server/health`, {
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const body = await res.json();
        const status = body?.status ?? body?.data?.status;
        if (!status || status === "ok") {
          console.log("✓ Directus готов");
          return;
        }
      }
    } catch {
      // ещё не поднялся
    }

    if (i % 4 === 0 && i > 0) {
      console.log(`  ...ещё ждём (${i * 3}с)`);
    }
    await new Promise((r) => setTimeout(r, 3000));
  }

  console.error("\n❌ Directus не ответил за 3 минуты.");
  console.error("   Проверьте логи:\n   npm run crm:logs\n");
  process.exit(1);
}

async function login() {
  const { data } = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  return data.access_token;
}

async function collectionExists(token, name) {
  try {
    await request(`/collections/${name}`, {}, token);
    return true;
  } catch {
    return false;
  }
}

async function createCollection(token, config) {
  if (await collectionExists(token, config.collection)) {
    console.log(`  ✓ ${config.collection} уже существует`);
    return;
  }
  await request("/collections", {
    method: "POST",
    body: JSON.stringify(config),
  }, token);
  console.log(`  + ${config.collection} создана`);
}

async function ensureCrmFolder(token) {
  if (await collectionExists(token, "crm")) {
    console.log("  ✓ папка crm уже существует");
    return;
  }
  await request("/collections", {
    method: "POST",
    body: JSON.stringify({
      collection: "crm",
      fields: [],
      meta: {
        collection: "crm",
        icon: "folder",
        hidden: false,
        singleton: false,
      },
      schema: null,
    }),
  }, token);
  console.log("  + папка crm создана");
}

const statusChoices = [
  { text: "Новая", value: "new" },
  { text: "В работе", value: "in_progress" },
  { text: "Квалифицирована", value: "qualified" },
  { text: "Выиграна", value: "won" },
  { text: "Проиграна", value: "lost" },
];

const dealStages = [
  { text: "Лид", value: "lead" },
  { text: "Переговоры", value: "negotiation" },
  { text: "Предложение", value: "proposal" },
  { text: "Контракт", value: "contract" },
  { text: "Закрыта", value: "closed" },
];

async function main() {
  checkDocker();
  checkContainers();
  await waitForDirectus();

  console.log("Вход в Directus...");
  const token = await login();

  console.log("Создание CRM-схемы...");
  await ensureCrmFolder(token);

  await createCollection(token, {
    collection: "companies",
    meta: { icon: "business", group: "crm", display_template: "{{name}}" },
    schema: { name: "companies" },
    fields: [
      { field: "id", type: "uuid", meta: { hidden: true, readonly: true, interface: "input", special: ["uuid"] }, schema: { is_primary_key: true, has_default_value: true } },
      { field: "name", type: "string", meta: { interface: "input", required: true }, schema: {} },
      { field: "website", type: "string", meta: { interface: "input" }, schema: {} },
      { field: "industry", type: "string", meta: { interface: "input" }, schema: {} },
      { field: "notes", type: "text", meta: { interface: "input-multiline" }, schema: {} },
    ],
  });

  await createCollection(token, {
    collection: "contacts",
    meta: { icon: "person", group: "crm", display_template: "{{name}} <{{email}}>" },
    schema: { name: "contacts" },
    fields: [
      { field: "id", type: "uuid", meta: { hidden: true, readonly: true, interface: "input", special: ["uuid"] }, schema: { is_primary_key: true, has_default_value: true } },
      { field: "name", type: "string", meta: { interface: "input", required: true }, schema: {} },
      { field: "email", type: "string", meta: { interface: "input", required: true }, schema: {} },
      { field: "phone", type: "string", meta: { interface: "input" }, schema: {} },
      { field: "position", type: "string", meta: { interface: "input" }, schema: {} },
      { field: "company", type: "uuid", meta: { interface: "select-dropdown-m2o", special: ["m2o"] }, schema: {} },
    ],
  });

  await createCollection(token, {
    collection: "leads",
    meta: { icon: "inbox", group: "crm", display_template: "{{name}} — {{status}}" },
    schema: { name: "leads" },
    fields: [
      { field: "id", type: "uuid", meta: { hidden: true, readonly: true, interface: "input", special: ["uuid"] }, schema: { is_primary_key: true, has_default_value: true } },
      { field: "status", type: "string", meta: { interface: "select-dropdown", options: { choices: statusChoices } }, schema: { default_value: "new" } },
      { field: "name", type: "string", meta: { interface: "input", required: true }, schema: {} },
      { field: "email", type: "string", meta: { interface: "input", required: true }, schema: {} },
      { field: "phone", type: "string", meta: { interface: "input" }, schema: {} },
      { field: "message", type: "text", meta: { interface: "input-multiline" }, schema: {} },
      { field: "source", type: "string", meta: { interface: "input" }, schema: { default_value: "website" } },
      { field: "budget", type: "integer", meta: { interface: "input" }, schema: {} },
    ],
  });

  await createCollection(token, {
    collection: "deals",
    meta: { icon: "payments", group: "crm", display_template: "{{title}} — {{amount}} ₽" },
    schema: { name: "deals" },
    fields: [
      { field: "id", type: "uuid", meta: { hidden: true, readonly: true, interface: "input", special: ["uuid"] }, schema: { is_primary_key: true, has_default_value: true } },
      { field: "title", type: "string", meta: { interface: "input", required: true }, schema: {} },
      { field: "amount", type: "integer", meta: { interface: "input" }, schema: {} },
      { field: "stage", type: "string", meta: { interface: "select-dropdown", options: { choices: dealStages } }, schema: { default_value: "lead" } },
      { field: "contact", type: "uuid", meta: { interface: "select-dropdown-m2o", special: ["m2o"] }, schema: {} },
      { field: "company", type: "uuid", meta: { interface: "select-dropdown-m2o", special: ["m2o"] }, schema: {} },
      { field: "notes", type: "text", meta: { interface: "input-multiline" }, schema: {} },
    ],
  });

  for (const rel of [
    { collection: "contacts", field: "company", related: "companies" },
    { collection: "deals", field: "contact", related: "contacts" },
    { collection: "deals", field: "company", related: "companies" },
  ]) {
    try {
      await request("/relations", {
        method: "POST",
        body: JSON.stringify({
          collection: rel.collection,
          field: rel.field,
          related_collection: rel.related,
          meta: { one_field: null, sort_field: null },
          schema: { on_delete: "SET NULL" },
        }),
      }, token);
      console.log(`  + связь ${rel.collection}.${rel.field} → ${rel.related}`);
    } catch (e) {
      if (String(e).includes("already") || String(e).includes("duplicate")) {
        console.log(`  ✓ связь ${rel.collection}.${rel.field} уже есть`);
      }
    }
  }

  console.log("\n✓ CRM-схема применена.");
  console.log(`  Админка: ${BASE}`);
  console.log(`  Логин:   ${EMAIL}`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
