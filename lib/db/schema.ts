import { bigint, boolean, index, integer, jsonb, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import type { Entry, Language, PageText } from "../workspace/integrity";

const dates = () => ({
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().$onUpdate(() => new Date()).notNull(),
});

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  ...dates(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  token: text("token").notNull().unique(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  ...dates(),
}, (table) => [index("session_user_idx").on(table.userId)]);

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
  scope: text("scope"),
  password: text("password"),
  ...dates(),
}, (table) => [index("account_user_idx").on(table.userId), uniqueIndex("account_provider_idx").on(table.providerId, table.accountId)]);

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  ...dates(),
}, (table) => [index("verification_identifier_idx").on(table.identifier)]);

export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

export const patient = pgTable("patient", {
  owner: text("owner").primaryKey().references(() => user.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  language: text("language").$type<Language>().notNull(),
  contact: text("contact").notNull(),
});

export const document = pgTable("patient_document", {
  id: uuid("id").primaryKey().defaultRandom(),
  owner: text("owner").notNull().references(() => user.id, { onDelete: "cascade" }),
  name: text("name").notNull(), category: text("category").notNull(), mime: text("mime").notNull(),
  size: integer("size").notNull(), status: text("status").notNull(), error: text("error"),
  digest: text("digest"), lease: uuid("lease"),
  pages: jsonb("pages").$type<PageText[]>().notNull().default([]),
  entries: jsonb("entries").$type<Entry[]>().notNull().default([]),
  ...dates(),
}, t => [index("patient_doc_owner").on(t.owner), uniqueIndex("patient_doc_digest").on(t.owner, t.digest)]);

export const auditEvent = pgTable("workspace_event", {
  id: uuid("id").primaryKey().defaultRandom(), owner: text("owner").notNull().references(() => user.id, { onDelete: "cascade" }),
  docId: uuid("doc_id"), entryId: uuid("entry_id"), action: text("action").notNull(), createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, t => [index("workspace_event_owner_time").on(t.owner,t.createdAt)]);
