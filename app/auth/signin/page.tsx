"use client";

import { signIn } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, CheckCircle2, AlertCircle } from "lucide-react";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState("");
  const [rememberEmail, setRememberEmail] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const googleEnabled = typeof process !== "undefined" && process.env.NEXT_PUBLIC_GOOGLE_OAUTH === "enabled";
  const [failures, setFailures] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState<number | null>(null);

  const isEmailValid = useMemo(() => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email), [email]);
  const isPasswordValid = useMemo(() => password.length >= 6, [password]);
  const isFormValid = isEmailValid && isPasswordValid;

  useEffect(() => {
    setError("");
    setSuccess("");
  }, [email, password]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sr_remember_email");
      if (saved) {
        setEmail(saved);
        setRememberEmail(true);
      }
    } catch {}
  }, []);

  // Prefill email from query param if provided (e.g., after trying to sign up with an existing email)
  useEffect(() => {
    try {
      const paramEmail = searchParams?.get("email");
      if (paramEmail) setEmail(paramEmail);
    } catch {}
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutUntil && Date.now() < lockoutUntil) return;
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (rememberEmail) {
        try {
          localStorage.setItem("sr_remember_email", email);
        } catch {}
      } else {
        try {
          localStorage.removeItem("sr_remember_email");
        } catch {}
      }

      if (result?.error) {
        setError(typeof result.error === "string" ? result.error : "Invalid credentials");
        const nextFailures = failures + 1;
        setFailures(nextFailures);
        if (nextFailures >= 3) {
          const until = Date.now() + 10000;
          setLockoutUntil(until);
          setTimeout(() => setLockoutUntil(null), 10000);
        }
      } else {
        setSuccess("Signed in successfully");
        setFailures(0);
        setTimeout(() => {
          router.push("/dashboard");
          router.refresh();
        }, 500);
      }
    } catch (error) {
      setError("An error occurred during sign in");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h1 className="text-center text-3xl font-bold bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-600 mb-2">
          Welcome Back
        </h1>
        <h2 className="text-center text-sm text-zinc-500 dark:text-neutral-400">
          Sign in to access your admin dashboard
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-zinc-200 rounded-xl sm:px-10 dark:bg-neutral-900/50 dark:border-neutral-800 backdrop-blur-sm transition-colors">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-zinc-700 dark:text-neutral-300"
              >
                Email address
              </label>
              <div className="mt-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-neutral-500">
                  <Mail size={18} />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  aria-invalid={!isEmailValid}
                  onChange={(e) => setEmail(e.target.value)}
                className="appearance-none block w-full pl-10 pr-3 py-2 border border-zinc-200 rounded-lg bg-white placeholder-zinc-400 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:placeholder-neutral-500 dark:text-neutral-200 transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              {!isEmailValid && email.length > 0 && (
                <div className="mt-2 flex items-center text-xs text-red-600 dark:text-red-500">
                  <AlertCircle className="mr-1" size={14} /> Invalid email format
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-zinc-700 dark:text-neutral-300"
              >
                Password
              </label>
              <div className="mt-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-neutral-500">
                  <Lock size={18} />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  aria-invalid={!isPasswordValid}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyUp={(e) => setCapsLockOn(e.getModifierState && e.getModifierState("CapsLock"))}
                className="appearance-none block w-full pl-10 pr-10 py-2 border border-zinc-200 rounded-lg bg-white placeholder-zinc-400 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:placeholder-neutral-500 dark:text-neutral-200 transition-colors"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-500 dark:text-neutral-500 dark:hover:text-neutral-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {!isPasswordValid && password.length > 0 && (
                <div className="mt-2 flex items-center text-xs text-red-600 dark:text-red-500">
                  <AlertCircle className="mr-1" size={14} /> Password must be at least 6 characters
                </div>
              )}
              {capsLockOn && (
                <div className="mt-2 flex items-center text-xs text-amber-600 dark:text-amber-500">
                  <AlertCircle className="mr-1" size={14} /> Caps Lock is on
                </div>
              )}
            </div>

            {error && (
              <div className="text-red-600 dark:text-red-500 text-sm bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                {error}
              </div>
            )}
            {success && (
              <div className="text-green-600 dark:text-green-500 text-sm bg-green-500/10 border border-green-500/30 rounded-lg p-3 flex items-center">
                <CheckCircle2 className="mr-2" size={16} /> {success}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={isLoading || !isFormValid || Boolean(lockoutUntil && Date.now() < lockoutUntil)}
                className="btn-shine btn-press w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Sign in"
                )}
              </button>
              {lockoutUntil && Date.now() < lockoutUntil && (
                <div className="mt-2 text-xs text-red-600 dark:text-red-500">
                  Too many failed attempts. Please wait a moment.
                </div>
              )}
              <div className="mt-3 flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-neutral-400">
                  <input
                    type="checkbox"
                    checked={rememberEmail}
                    onChange={(e) => setRememberEmail(e.target.checked)}
                    className="h-4 w-4 rounded border-zinc-300 dark:border-neutral-700"
                  />
                  Remember email
                </label>
                <Link href="/auth/reset" className="text-xs text-blue-600 hover:text-blue-500 dark:text-blue-500 dark:hover:text-blue-400">
                  Forgot password?
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="mt-6 text-center text-sm">
        <span className="text-zinc-600 dark:text-neutral-400">Don't have an account?</span>{" "}
        <Link
          href="/auth/signup"
          className="text-blue-600 hover:text-blue-500 font-medium dark:text-blue-500 dark:hover:text-blue-400"
        >
          Sign up
        </Link>
      </div>

      <div className="mt-4 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white px-4 py-5 border border-zinc-200 rounded-xl dark:bg-neutral-900/50 dark:border-neutral-800">
          <div className="flex items-center">
            <div className="flex-1 h-px bg-zinc-200 dark:bg-neutral-800" />
            <span className="mx-4 text-xs text-zinc-500 dark:text-neutral-400">Or continue with</span>
            <div className="flex-1 h-px bg-zinc-200 dark:bg-neutral-800" />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3">
            <button
              type="button"
              disabled={!googleEnabled}
              onClick={() => signIn("google")}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
            >
              <span className="h-4 w-4 rounded-sm bg-gradient-to-br from-red-500 via-yellow-500 to-green-500" />
              Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
