import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

function connect() {
  if (!process.env.DATABASE_URL)
    throw new Error("Database configuration required.");
  return drizzle(
    postgres(process.env.DATABASE_URL, {
      prepare: false,
      max: 5,
      idle_timeout: 20,
      connect_timeout: 10,
    }),
    { schema },
  );
}
let instance: ReturnType<typeof connect> | undefined;
export function database() {
  return (instance ??= connect());
}
