import { count } from "drizzle-orm";
import type { Db } from "./client";
import { brainNotes, members, subscriptions } from "./schema";

const people = [
  { email: "asha.admin@example.test", role: "admin" as const },
  { email: "ben.member@example.test", role: "member" as const },
  { email: "cara.member@example.test", role: "member" as const },
];

/** Adds invented people once. Safe to run again. */
export async function seed(db: Db) {
  const [row] = await db.select({ n: count() }).from(members);
  if (row && row.n > 0) return false;
  const added = await db.insert(members).values(people).returning();
  for (const m of added) {
    await db.insert(brainNotes).values({ memberId: m.id, folder: "About me", title: "My business", body: `Made up notes for ${m.email}.` });
    await db.insert(subscriptions).values({ memberId: m.id, name: "Pretend AI plan", category: "AI", monthlyCents: 2000 });
  }
  return true;
}
