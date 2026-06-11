import {
  createDirectus,
  createItem,
  readItems,
  rest,
  staticToken,
} from "@directus/sdk";

export interface Company {
  id: string;
  name: string;
  website?: string;
  industry?: string;
  notes?: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  position?: string;
  company?: string;
}

export interface Lead {
  id: string;
  status: "new" | "in_progress" | "qualified" | "won" | "lost";
  name: string;
  email: string;
  phone?: string;
  message?: string;
  source?: string;
  budget?: number;
  date_created?: string;
}

export interface Deal {
  id: string;
  title: string;
  amount?: number;
  stage: "lead" | "negotiation" | "proposal" | "contract" | "closed";
  contact?: string;
  company?: string;
  notes?: string;
}

export interface DirectusSchema {
  companies: Company[];
  contacts: Contact[];
  leads: Lead[];
  deals: Deal[];
}

function getDirectusUrl() {
  return process.env.DIRECTUS_URL || "http://localhost:8055";
}

function getDirectusToken() {
  return process.env.DIRECTUS_TOKEN || "";
}

export function createDirectusClient() {
  const client = createDirectus<DirectusSchema>(getDirectusUrl()).with(rest());

  const token = getDirectusToken();
  if (token) {
    return client.with(staticToken(token));
  }

  return client;
}

export async function createLead(data: {
  name: string;
  email: string;
  message?: string;
  phone?: string;
  source?: string;
  budget?: number;
}) {
  const client = createDirectusClient();

  return client.request(
    createItem("leads", {
      status: "new",
      source: data.source ?? "website",
      ...data,
    })
  );
}

export async function getLeads(limit = 50) {
  const client = createDirectusClient();

  return client.request(
    readItems("leads", {
      sort: ["-date_created"],
      limit,
    })
  );
}
