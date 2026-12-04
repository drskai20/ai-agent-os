// One typed schema for local (PGlite) and hosted (Postgres). Times are milliseconds since 1970.
import { sql } from "drizzle-orm";
import { bigint, boolean, integer, jsonb, pgTable, primaryKey, text, uniqueIndex, index } from "drizzle-orm/pg-core";

const id = () => text("id").primaryKey().default(sql`gen_random_uuid()::text`);
const time = (name: string) => bigint(name, { mode: "number" });
const createdAt = () => time("created_at").notNull().default(sql`(extract(epoch from now()) * 1000)::bigint`);
const memberId = () => text("member_id").notNull().references(() => members.id, { onDelete: "cascade" });

export const members = pgTable("members", {
  id: id(),
  email: text("email").notNull().unique(),
  role: text("role", { enum: ["member", "admin"] }).notNull().default("member"),
  status: text("status", { enum: ["active", "cancelling", "declined", "churned"] }).notNull().default("active"),
  accessEndsAt: time("access_ends_at"),
  misses: integer("misses").notNull().default(0),
  createdAt: createdAt(),
});

// Access
export const signInCodes = pgTable("sign_in_codes", { id: id(), memberId: memberId(), codeHash: text("code_hash").notNull(), expiresAt: time("expires_at").notNull(), usedAt: time("used_at"), attempts: integer("attempts").notNull().default(0), createdAt: createdAt() });
export const signInLinks = pgTable("sign_in_links", { id: id(), memberId: memberId(), linkHash: text("link_hash").notNull().unique(), expiresAt: time("expires_at").notNull(), usedAt: time("used_at"), createdAt: createdAt() });
export const sessions = pgTable("sessions", { id: id(), memberId: memberId(), tokenHash: text("token_hash").notNull().unique(), expiresAt: time("expires_at").notNull(), lastSeenAt: time("last_seen_at").notNull(), createdAt: createdAt() });
export const syncRuns = pgTable("sync_runs", { id: id(), result: text("result").notNull(), seen: integer("seen").notNull(), removed: integer("removed").notNull(), createdAt: createdAt() });
export const webhookEvents = pgTable("webhook_events", { idempotencyKey: text("idempotency_key").primaryKey(), kind: text("kind").notNull(), payload: jsonb("payload").notNull(), createdAt: createdAt() });
export const auditLog = pgTable("audit_log", { id: id(), actorId: text("actor_id").references(() => members.id, { onDelete: "set null" }), action: text("action").notNull(), detail: jsonb("detail"), createdAt: createdAt() });

// Engines
export const engineConnections = pgTable("engine_connections", { id: id(), memberId: memberId(), service: text("service").notNull(), sealedKey: text("sealed_key").notNull(), last4: text("last4").notNull(), createdAt: createdAt() }, (t) => [uniqueIndex().on(t.memberId, t.service)]);
export const enginePreferences = pgTable("engine_preferences", { memberId: memberId().primaryKey(), defaultEngine: text("default_engine").notNull().default("auto"), routing: jsonb("routing"), createdAt: createdAt() });
export const routingPicks = pgTable("routing_picks", { id: id(), memberId: memberId(), jobKind: text("job_kind").notNull(), engine: text("engine").notNull(), createdAt: createdAt() });
export const toolFlags = pgTable("tool_flags", { toolKey: text("tool_key").primaryKey(), enabled: boolean("enabled").notNull().default(true) });

// Work
export const agents = pgTable("agents", { id: id(), memberId: memberId(), parentId: text("parent_id"), name: text("name").notNull(), job: text("job").notNull(), engine: text("engine").notNull(), skills: jsonb("skills").notNull(), state: text("state").notNull().default("idle"), createdAt: createdAt() });
export const runs = pgTable("runs", { id: id(), memberId: memberId(), agentId: text("agent_id").references(() => agents.id, { onDelete: "set null" }), tool: text("tool"), engine: text("engine").notNull(), status: text("status").notNull(), result: text("result"), createdAt: createdAt() }, (t) => [index().on(t.memberId, t.createdAt)]);
export const runSteps = pgTable("run_steps", { id: id(), memberId: memberId(), runId: text("run_id").notNull().references(() => runs.id, { onDelete: "cascade" }), position: integer("position").notNull(), label: text("label").notNull(), status: text("status").notNull(), createdAt: createdAt() });
export const approvals = pgTable("approvals", { id: id(), memberId: memberId(), runId: text("run_id").references(() => runs.id, { onDelete: "set null" }), kind: text("kind", { enum: ["send", "post", "publish", "spend"] }).notNull(), draft: text("draft").notNull(), status: text("status", { enum: ["waiting", "approved", "rejected"] }).notNull().default("waiting"), decidedAt: time("decided_at"), createdAt: createdAt() });
export const usageEvents = pgTable("usage_events", { id: id(), memberId: memberId(), runId: text("run_id").references(() => runs.id, { onDelete: "set null" }), engine: text("engine").notNull(), credits: integer("credits").notNull(), createdAt: createdAt() });
export const boardTasks = pgTable("board_tasks", { id: id(), memberId: memberId(), agentId: text("agent_id").references(() => agents.id, { onDelete: "set null" }), title: text("title").notNull(), column: text("board_column").notNull(), position: integer("position").notNull().default(0), createdAt: createdAt() });

// Brain
export const brainNotes = pgTable("brain_notes", { id: id(), memberId: memberId(), folder: text("folder").notNull(), title: text("title").notNull(), body: text("body").notNull(), createdAt: createdAt() }, (t) => [uniqueIndex().on(t.memberId, t.folder, t.title)]);
export const brainLinks = pgTable("brain_links", { memberId: memberId(), fromId: text("from_id").notNull().references(() => brainNotes.id, { onDelete: "cascade" }), toId: text("to_id").notNull().references(() => brainNotes.id, { onDelete: "cascade" }) }, (t) => [primaryKey({ columns: [t.fromId, t.toId] })]);

// Challenge
export const challengeEnrolments = pgTable("challenge_enrolments", { memberId: memberId().primaryKey(), startsAt: time("starts_at").notNull(), createdAt: createdAt() });
export const outreachLogs = pgTable("outreach_logs", { id: id(), memberId: memberId(), day: integer("day").notNull(), channel: text("channel").notNull(), sent: integer("sent").notNull().default(0), replies: integer("replies").notNull().default(0), callsBooked: integer("calls_booked").notNull().default(0), createdAt: createdAt() }, (t) => [uniqueIndex().on(t.memberId, t.day, t.channel)]);

// Studio and money
export const suiteProjects = pgTable("suite_projects", { id: id(), memberId: memberId(), name: text("name").notNull(), stage: text("stage").notNull(), spendCapCredits: integer("spend_cap_credits").notNull(), createdAt: createdAt() });
export const thumbnailRenders = pgTable("thumbnail_renders", { id: id(), memberId: memberId(), prompt: text("prompt").notNull(), status: text("status").notNull(), credits: integer("credits").notNull(), imagePath: text("image_path"), createdAt: createdAt() });
export const subscriptions = pgTable("subscriptions", { id: id(), memberId: memberId(), name: text("name").notNull(), category: text("category").notNull(), monthlyCents: integer("monthly_cents").notNull(), currency: text("currency").notNull().default("USD"), createdAt: createdAt() });

// Safety
export const confirmCodes = pgTable("confirm_codes", { id: id(), memberId: memberId(), action: text("action").notNull(), codeHash: text("code_hash").notNull(), expiresAt: time("expires_at").notNull(), usedAt: time("used_at"), createdAt: createdAt() });
