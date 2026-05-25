import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { isAuthenticated, isAdminConfigured } from "@/lib/auth";
import { loginAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAuthenticated()) {
    redirect("/admin");
  }
  const params = await searchParams;
  const showError = params?.error === "1";
  const configured = isAdminConfigured();

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-background">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-foreground mb-6"
        >
          <ArrowLeft size={16} /> Back to site
        </Link>
        <div className="glass-panel rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold">Admin Sign In</h1>
              <p className="text-sm text-foreground-muted">
                Sign in to manage your content.
              </p>
            </div>
          </div>

          {!configured && (
            <div className="mb-4 rounded-lg border border-brand-orange/40 bg-brand-orange/10 px-4 py-3 text-sm text-foreground">
              <strong>ADMIN_PASSWORD</strong> belum di-set. Tambahkan ke{" "}
              <code className="font-mono text-xs">.env.local</code> (lokal)
              atau Project Environment Variables di Vercel sebelum login.
            </div>
          )}

          {showError && (
            <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              Password salah / Incorrect password.
            </div>
          )}

          <form action={loginAction} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-xs font-semibold text-foreground-muted"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoFocus
                className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand-blue hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
