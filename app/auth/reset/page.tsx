"use client";

import { useState } from "react";
import Link from "next/link";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      setTimeout(() => {
        setMessage("If an account exists for this email, a reset link has been sent.");
        setIsLoading(false);
      }, 600);
    } catch {
      setError("Failed to request reset link");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h1 className="text-center text-3xl font-bold bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-600 mb-2">
          Reset Password
        </h1>
        <h2 className="text-center text-sm text-zinc-500 dark:text-neutral-400">
          Enter your email to receive a reset link
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-zinc-200 rounded-xl sm:px-10 dark:bg-neutral-900/50 dark:border-neutral-800 backdrop-blur-sm transition-colors">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-neutral-300">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-zinc-200 rounded-lg bg-white placeholder-zinc-400 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:placeholder-neutral-500 dark:text-neutral-200 transition-colors"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-600 dark:text-red-500 text-sm bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                {error}
              </div>
            )}
            {message && (
              <div className="text-green-600 dark:text-green-500 text-sm bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                {message}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-shine btn-press w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Send reset link"
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center text-sm">
            <Link href="/auth/signin" className="text-blue-600 hover:text-blue-500 font-medium dark:text-blue-500 dark:hover:text-blue-400">
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
