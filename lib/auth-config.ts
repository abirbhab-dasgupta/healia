export class AuthConfigurationError extends Error {}

export function readAuthConfig(env: Record<string, string | undefined>) {
  const databaseURL = env.DATABASE_URL;
  const secret = env.BETTER_AUTH_SECRET;
  const baseURL = env.BETTER_AUTH_URL;
  if (!databaseURL || !/^postgres(ql)?:\/\//.test(databaseURL)) {
    throw new AuthConfigurationError("Set DATABASE_URL to your Neon PostgreSQL connection string.");
  }
  if (!secret || secret.length < 32) {
    throw new AuthConfigurationError("Set BETTER_AUTH_SECRET to a random value of at least 32 characters.");
  }
  if (!baseURL) throw new AuthConfigurationError("Set BETTER_AUTH_URL to the application origin.");
  let origin: URL;
  try { origin = new URL(baseURL); } catch { throw new AuthConfigurationError("BETTER_AUTH_URL must be a valid URL."); }
  if (!['http:', 'https:'].includes(origin.protocol) || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash) {
    throw new AuthConfigurationError("BETTER_AUTH_URL must be an HTTP application origin without a path.");
  }
  if (env.NODE_ENV === 'production' && origin.protocol !== 'https:') {
    throw new AuthConfigurationError("Production authentication requires an HTTPS origin.");
  }
  const google = env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
    ? { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET }
    : undefined;
  return { databaseURL, secret, baseURL: origin.origin, google };
}
