import { mkdirSync } from "node:fs";
import { migrate } from "drizzle-orm/pglite/migrator";
import { createDb } from "../src/lib/db/client";
import { seed } from "../src/lib/db/seed";

mkdirSync(".data", { recursive: true });
const db = createDb(".data/db");
await migrate(db, { migrationsFolder: "drizzle" });
console.log((await seed(db)) ? "Database made and filled with fake people." : "Database is ready. Fake people were already there.");
await db.$client.close();
