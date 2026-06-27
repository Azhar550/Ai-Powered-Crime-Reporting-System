"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Mail, Lock, Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import { signIn } from "next-auth/react";

export default function SignUp() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState("");
  const [emailSuggestion, setEmailSuggestion] = useState<string | null>(null);
  const [showEmailTaken, setShowEmailTaken] = useState(false);

  const isEmailValid = useMemo(() => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(formData.email), [formData.email]);
  const isNameValid = useMemo(() => formData.name.trim().length >= 2, [formData.name]);
  const isPasswordValid = useMemo(() => formData.password.length >= 8, [formData.password]);
  const passwordsMatch = useMemo(() => formData.password === formData.confirmPassword, [formData.password, formData.confirmPassword]);
  const strengthScore = useMemo(() => {
    let score = 0;
    if (formData.password.length >= 8) score += 1;
    if (/[A-Z]/.test(formData.password)) score += 1;
    if (/[a-z]/.test(formData.password)) score += 1;
    if (/\d/.test(formData.password)) score += 1;
    if (/[^A-Za-z0-9]/.test(formData.password)) score += 1;
    return score;
  }, [formData.password]);
  const strengthLabel = useMemo(() => {
    if (strengthScore <= 2) return "Weak";
    if (strengthScore === 3 || strengthScore === 4) return "Medium";
    return "Strong";
  }, [strengthScore]);
  const strengthColor = useMemo(() => {
    if (strengthScore <= 2) return "bg-red-500";
    if (strengthScore === 3 || strengthScore === 4) return "bg-yellow-500";
    return "bg-green-600";
  }, [strengthScore]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (!isNameValid || !isEmailValid || !isPasswordValid || !passwordsMatch) {
      setError("Please fix the validation errors");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const serverMsg = (data && (data.error || data.message)) || "Something went wrong";
        // If email is already in use, surface a special flag so UI can offer signin
        const isEmailTaken = serverMsg === "Email already in use";
        throw new Error(serverMsg + (isEmailTaken ? "|EMAIL_TAKEN" : ""));
      }

      setSuccess("Account created successfully");
      await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Failed to sign up";
      // Detect our EMAIL_TAKEN marker
      if (msg.includes("|EMAIL_TAKEN")) {
        setError(msg.replace("|EMAIL_TAKEN", ""));
        setShowEmailTaken(true);
      } else {
        setError(msg);
        setShowEmailTaken(false);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (e.target.name === "email") {
      const val = e.target.value;
      const suggestions: Record<string, string> = {
        "gmial.com": "gmail.com",
        "gamil.com": "gmail.com",
        "hotnail.com": "hotmail.com",
        "yaho.com": "yahoo.com",
      };
      const match = val.match(/@([^\s]+)/);
      if (match) {
        const domain = match[1].toLowerCase();
        setEmailSuggestion(suggestions[domain] ? val.replace(domain, suggestions[domain]) : null);
      } else {
        setEmailSuggestion(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h1 className="text-center text-3xl font-bold bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-600 mb-2">
          Create Account
        </h1>
        <h2 className="text-center text-sm text-zinc-500 dark:text-neutral-400">
          Sign up to get started
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white backdrop-blur-sm py-8 px-4 shadow-xl border border-zinc-200 rounded-xl sm:px-10 dark:bg-neutral-900/50 dark:border-neutral-800 transition-colors">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-zinc-700 dark:text-neutral-300"
              >
                Full Name
              </label>
              <div className="mt-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-neutral-500">
                  <User size={18} />
                </span>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  aria-invalid={!isNameValid}
                  onChange={handleChange}
                className="appearance-none block w-full pl-10 pr-3 py-2 border border-zinc-200 rounded-lg bg-white placeholder-zinc-400 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:placeholder-neutral-500 dark:text-neutral-200 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              {!isNameValid && formData.name.length > 0 && (
                <div className="mt-2 flex items-center text-xs text-red-600 dark:text-red-500">
                  <AlertCircle className="mr-1" size={14} /> Name must be at least 2 characters
                </div>
              )}
            </div>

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
                  value={formData.email}
                  aria-invalid={!isEmailValid}
                  onChange={handleChange}
                className="appearance-none block w-full pl-10 pr-3 py-2 border border-zinc-200 rounded-lg bg-white placeholder-zinc-400 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:placeholder-neutral-500 dark:text-neutral-200 transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              {!isEmailValid && formData.email.length > 0 && (
                <div className="mt-2 flex items-center text-xs text-red-600 dark:text-red-500">
                  <AlertCircle className="mr-1" size={14} /> Invalid email format
                </div>
              )}
              {emailSuggestion && (
                <div className="mt-2 flex items-center text-xs text-amber-600 dark:text-amber-500">
                  Did you mean
                  <button
                    type="button"
                    className="ml-1 underline hover:text-amber-700"
                    onClick={() => setFormData((prev) => ({ ...prev, email: emailSuggestion }))}
                  >
                    {emailSuggestion}
                  </button>
                  ?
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
                  required
                  value={formData.password}
                  onChange={handleChange}
                className="appearance-none block w-full pl-10 pr-10 py-2 border border-zinc-200 rounded-lg bg-white placeholder-zinc-400 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:placeholder-neutral-500 dark:text-neutral-200 transition-colors"
                  placeholder="Create a password"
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
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-neutral-400">
                  <span>Password strength: {strengthLabel}</span>
                  <span>{strengthScore}/5</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-zinc-200 dark:bg-neutral-800">
                  <div className={`${strengthColor} h-2 rounded-full`} style={{ width: `${(strengthScore/5)*100}%` }} />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className={/[A-Z]/.test(formData.password) ? "text-green-600 dark:text-green-500" : "text-zinc-500 dark:text-neutral-400"}>
                    ✓ Uppercase letter
                  </div>
                  <div className={/[a-z]/.test(formData.password) ? "text-green-600 dark:text-green-500" : "text-zinc-500 dark:text-neutral-400"}>
                    ✓ Lowercase letter
                  </div>
                  <div className={/\d/.test(formData.password) ? "text-green-600 dark:text-green-500" : "text-zinc-500 dark:text-neutral-400"}>
                    ✓ Number
                  </div>
                  <div className={/[^A-Za-z0-9]/.test(formData.password) ? "text-green-600 dark:text-green-500" : "text-zinc-500 dark:text-neutral-400"}>
                    ✓ Symbol
                  </div>
                  <div className={formData.password.length >= 8 ? "text-green-600 dark:text-green-500" : "text-zinc-500 dark:text-neutral-400"}>
                    ✓ At least 8 characters
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-zinc-700 dark:text-neutral-300"
              >
                Confirm Password
              </label>
              <div className="mt-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-neutral-500">
                  <Lock size={18} />
                </span>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                className="appearance-none block w-full pl-10 pr-10 py-2 border border-zinc-200 rounded-lg bg-white placeholder-zinc-400 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:placeholder-neutral-500 dark:text-neutral-200 transition-colors"
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-500 dark:text-neutral-500 dark:hover:text-neutral-400"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {!passwordsMatch && formData.confirmPassword.length > 0 && (
                <div className="mt-2 flex items-center text-xs text-red-600 dark:text-red-500">
                  <AlertCircle className="mr-1" size={14} /> Passwords do not match
                </div>
              )}
            </div>

            {error && (
              <div className="text-red-600 dark:text-red-500 text-sm bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                {error}
                {showEmailTaken && (
                  <div className="mt-3 flex gap-3">
                    <button
                      type="button"
                      onClick={() => router.push(`/auth/signin?email=${encodeURIComponent(formData.email)}`)}
                      className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm"
                    >
                      Sign in instead
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        // focus email input so user can change it
                        const el = document.getElementById("email") as HTMLInputElement | null;
                        el?.focus();
                      }}
                      className="px-3 py-1 bg-gray-200 text-zinc-900 rounded-lg text-sm"
                    >
                      Change email
                    </button>
                  </div>
                )}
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
                disabled={isLoading || !isNameValid || !isEmailValid || !isPasswordValid || !passwordsMatch}
                className="btn-shine btn-press w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Sign up"
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-zinc-600 dark:text-neutral-400">Already have an account?</span>{" "}
            <Link
              href="/auth/signin"
              className="text-blue-600 hover:text-blue-500 font-medium dark:text-blue-500 dark:hover:text-blue-400"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
