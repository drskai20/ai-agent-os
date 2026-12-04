import { PGlite } from "@electric-sql/pglite";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

export function createDb(dataDir?: string) {
  return drizzle(new PGlite(dataDir), { schema });
}

export type Db = ReturnType<typeof createDb>;
type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

/** Runs work as one member. The database itself hides every other member's rows. */
export function asMember<T>(db: Db, memberId: string, work: (tx: Tx) => Promise<T>) {
  return db.transaction(async (tx) => {
    await tx.execute(sql`select set_config('app.member_id', ${memberId}, true)`);
    await tx.execute(sql`set local role app_member`);
    return work(tx);
  });
}
