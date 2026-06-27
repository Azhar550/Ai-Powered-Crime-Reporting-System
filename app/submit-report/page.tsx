"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { ReportWizard } from "@/components/report/ReportWizard";

export default function SubmitReport() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return; // Still loading

    if (!session) {
      router.push("/auth/signin");
    }
  }, [session, status, router]);

  if (status === "loading") {
    return (
      <div className="relative min-h-screen bg-white dark:bg-black selection:bg-sky-500/20 overflow-hidden flex items-center justify-center transition-colors">
        <div className="text-zinc-900 dark:text-white">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="relative min-h-screen bg-white dark:bg-black selection:bg-sky-500/20 overflow-hidden transition-colors">
        <main className="relative px-6 pt-32 text-zinc-900 dark:text-white">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="bg-gradient-to-b from-white to-white/80 bg-clip-text text-5xl font-bold tracking-tight text-transparent">
              Authentication Required
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              You need to sign in to submit a report.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signin">
                <button className="group relative flex h-12 items-center justify-center gap-2 rounded-xl bg-sky-500 px-8 text-sm font-medium text-white transition-all hover:bg-sky-400">
                  Sign In
                </button>
              </Link>
              <Link href="/auth/signup">
                <button className="flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-8 text-sm font-medium text-zinc-900 ring-1 ring-inset ring-zinc-200 transition-all hover:bg-zinc-50 dark:bg-white/5 dark:text-white dark:ring-white/10 dark:hover:bg-white/10">
                  Sign Up
                </button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-white dark:bg-black selection:bg-sky-500/20 overflow-hidden transition-colors">
      {/* Gradient Background */}
      <div className="fixed inset-0 -z-10 min-h-screen pointer-events-none">
        <div className="absolute inset-0 h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.03),transparent_50%)] transition-colors" />
        <div className="absolute inset-0 h-full bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.15),transparent_75%)] dark:bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.04),transparent_70%)] transition-colors" />
      </div>

      <main className="relative px-6 pt-32 text-zinc-900 dark:text-white transition-colors">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex h-9 items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-4 text-sm text-sky-400">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              Secure & Anonymous
            </div>

            <h1 className="mt-8 bg-gradient-to-b from-white to-white/80 bg-clip-text text-5xl font-bold tracking-tight text-transparent">
              Submit Anonymous Report
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Your safety is our priority. All submissions are encrypted and
              anonymized.
            </p>
          </div>

          <div className="mt-16">
            <ReportWizard />
          </div>
        </div>
      </main>
    </div>
  );
}
