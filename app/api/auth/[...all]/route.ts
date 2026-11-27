import { getAuth } from "@/lib/auth";
import { AuthConfigurationError } from "@/lib/auth-config";

async function handler(request: Request) {
  try {
    return await getAuth().handler(request);
  } catch (error) {
    console.error("[Auth API Error]:", error);
    return Response.json({
      code: error instanceof AuthConfigurationError ? "AUTH_NOT_CONFIGURED" : "AUTH_UNAVAILABLE",
      message: "Sign-in is temporarily unavailable. Please try again later.",
    }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}

export { handler as GET, handler as POST };
