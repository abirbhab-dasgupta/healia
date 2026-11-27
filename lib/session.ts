import "server-only";
import { headers } from "next/headers";
import { getAuth } from "./auth";
import { AuthConfigurationError } from "./auth-config";

export async function getSession() {
  const requestHeaders = await headers();
  try {
    return await getAuth().api.getSession({ headers: requestHeaders });
  } catch (error) {
    if (error instanceof AuthConfigurationError) return null;
    throw error;
  }
}
