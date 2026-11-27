import { AuthShell } from "@/components/auth/auth-shell";
import { LogoutForm } from "@/components/auth/logout-form";

export const metadata = { title: "Sign out | Healia" };

export default function LogoutPage() { return <AuthShell mode="logout"><LogoutForm /></AuthShell>; }
