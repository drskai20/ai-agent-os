import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/pglite/migrator";
import { beforeAll, describe, expect, it } from "vitest";
import { asMember, createDb, type Db } from "@/lib/db/client";
import { brainNotes, members } from "@/lib/db/schema";
import { seed } from "@/lib/db/seed";

let db: Db;
let ben: string;
let cara: string;

beforeAll(async () => {
  db = createDb();
  await migrate(db, { migrationsFolder: "drizzle" });
  await seed(db);
  const all = await db.select().from(members);
  ben = all.find((m) => m.email.startsWith("ben"))!.id;
  cara = all.find((m) => m.email.startsWith("cara"))!.id;
});

describe("row level security", () => {
  it("shows only your own rows when the query forgets the filter", async () => {
    const rows = await asMember(db, ben, (tx) => tx.select().from(brainNotes));
    expect(rows.map((r) => r.memberId)).toEqual([ben]);
    const people = await asMember(db, ben, (tx) => tx.select().from(members));
    expect(people.map((p) => p.id)).toEqual([ben]);
  });

  it("blocks writing a row for someone else", async () => {
    await expect(asMember(db, ben, (tx) => tx.insert(brainNotes).values({ memberId: cara, folder: "x", title: "x", body: "x" }))).rejects.toThrow();
  });

  it("cannot change or delete another member's rows", async () => {
    const changed = await asMember(db, ben, (tx) => tx.update(brainNotes).set({ body: "taken" }).returning());
    expect(changed.map((r) => r.memberId)).toEqual([ben]);
    const gone = await asMember(db, ben, (tx) => tx.delete(brainNotes).returning());
    expect(gone.map((r) => r.memberId)).toEqual([ben]);
    const left = await db.select().from(brainNotes);
    expect(left.some((r) => r.memberId === cara && r.body !== "taken")).toBe(true);
  });

  it("shows nothing with no member set", async () => {
    expect(await asMember(db, "", (tx) => tx.select().from(brainNotes))).toEqual([]);
  });

  it("is forced on every table that has a member_id", async () => {
    const result = await db.execute(sql`
      select c.relname from pg_class c
      join pg_attribute a on a.attrelid = c.oid and a.attname = 'member_id'
      where c.relkind = 'r' and not (c.relrowsecurity and c.relforcerowsecurity)`);
    expect(result.rows).toEqual([]);
  });

  it("seeds only invented addresses", async () => {
    const all = await db.select().from(members);
    expect(all.every((m) => m.email.endsWith("@example.test"))).toBe(true);
  });
});
