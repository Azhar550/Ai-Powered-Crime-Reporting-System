import Link from "next/link";

export default function About() {
  return (
    <div className="relative min-h-screen bg-white dark:bg-black selection:bg-sky-500/20 overflow-hidden transition-colors">
      {/* Gradient Background */}
      <div className="fixed inset-0 -z-10 min-h-screen pointer-events-none">
        <div className="absolute inset-0 h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.03),transparent_50%)] transition-colors" />
        <div className="absolute inset-0 h-full bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.15),transparent_75%)] dark:bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.04),transparent_70%)] transition-colors" />
      </div>

      <main className="relative px-6 pt-32 text-zinc-900 dark:text-white transition-colors">
        <div className="mx-auto max-w-5xl">
          {/* Header Section */}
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
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Our Story & Mission
            </div>

            <h1 className="mt-8 bg-gradient-to-b from-white to-white/80 bg-clip-text text-5xl font-bold tracking-tight text-transparent">
              About SafeReport
              <span className="block text-2xl mt-4 bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                Empowering Communities Through Anonymous Reporting
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              SafeReport was founded on the belief that everyone deserves to
              report crimes and incidents without fear of retaliation or
              exposure.
            </p>
          </div>

          {/* Mission Section */}
          <div className="mt-24 rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-8 md:p-12 transition-colors">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4 transition-colors">
                Our Mission
              </h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
                To create safer communities by providing a secure, anonymous
                platform that empowers individuals to report crimes and
                incidents without compromising their safety or identity.
              </p>
            </div>
          </div>

          {/* Why We Exist */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-12 transition-colors">
              Why SafeReport Exists
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {[
                {
                  title: "Fear of Retaliation",
                  description:
                    "Many witnesses hesitate to report crimes due to fear of retaliation from perpetrators. SafeReport eliminates this barrier by ensuring complete anonymity.",
                  icon: (
                    <svg
                      className="h-6 w-6 text-sky-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                  ),
                },
                {
                  title: "Privacy Concerns",
                  description:
                    "In the digital age, privacy is paramount. We use military-grade encryption to protect your identity and ensure your information never falls into the wrong hands.",
                  icon: (
                    <svg
                      className="h-6 w-6 text-sky-400"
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
                  ),
                },
                {
                  title: "Accessibility Barriers",
                  description:
                    "Traditional reporting methods can be intimidating or inaccessible. Our platform is available 24/7, easy to use, and requires no personal information.",
                  icon: (
                    <svg
                      className="h-6 w-6 text-sky-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ),
                },
                {
                  title: "Community Safety",
                  description:
                    "When people feel safe to report, communities become safer. Every report helps law enforcement prevent future crimes and protect innocent lives.",
                  icon: (
                    <svg
                      className="h-6 w-6 text-sky-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  ),
                },
              ].map((reason, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-2xl bg-zinc-100 p-6 transition-all hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800/80"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-4 inline-flex rounded-xl bg-sky-500/10 p-3">
                      {reason.icon}
                    </div>
                    <h3 className="mb-3 text-xl font-medium text-zinc-900 dark:text-white">
                      {reason.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-24">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-12 transition-colors">
              Our Core Values
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Anonymity First",
                  description:
                    "Your identity is sacred. We never collect, store, or share personal information.",
                  icon: (
                    <svg
                      className="h-6 w-6 text-sky-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  ),
                },
                {
                  title: "Trust & Transparency",
                  description:
                    "We're open about our processes and committed to earning your trust through action.",
                  icon: (
                    <svg
                      className="h-6 w-6 text-sky-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  ),
                },
                {
                  title: "Community Impact",
                  description:
                    "Every report matters. We're dedicated to making communities safer, one report at a time.",
                  icon: (
                    <svg
                      className="h-6 w-6 text-sky-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  ),
                },
              ].map((value, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-2xl bg-zinc-100 p-8 transition-all hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800/80"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative text-center">
                    <div className="mb-5 inline-flex rounded-xl bg-sky-500/10 p-3">
                      {value.icon}
                    </div>
                    <h3 className="mb-3 text-lg font-medium text-zinc-900 dark:text-white">
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Impact Stats */}
          <div className="mt-24 rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-8 transition-colors">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white text-center mb-8 transition-colors">
              Our Impact
            </h2>
            <div className="grid gap-y-8 sm:grid-cols-4">
              {[
                { value: "100K+", label: "Anonymous Reports Filed" },
                { value: "100%", label: "Identity Protection Rate" },
                { value: "50+", label: "Law Enforcement Partners" },
                { value: "24/7", label: "Platform Availability" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-zinc-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology & Security */}
          <div className="mt-24 rounded-2xl bg-gradient-to-br from-sky-500/10 to-blue-500/10 p-8 md:p-12 border border-sky-500/20">
            <div className="text-center">
              <div className="inline-flex rounded-xl bg-sky-500/10 p-3 mb-6">
                <svg
                  className="h-8 w-8 text-sky-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 transition-colors">
                Built on Trust & Technology
              </h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
                SafeReport uses cutting-edge encryption technology, undergoes
                regular independent security audits, and maintains a strict
                no-logs policy. Our infrastructure is designed from the ground
                up to protect your anonymity while ensuring your reports reach
                the right authorities.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-24 mb-20 text-center">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 transition-colors">
              Join Us in Making Communities Safer
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
              Your voice matters. Report incidents anonymously and help create a
              safer environment for everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/submit-report">
                <button className="group relative inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-sky-500 px-8 text-sm font-medium text-white transition-all hover:bg-sky-400">
                  Submit Anonymous Report
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 12h14M12 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </Link>
              <Link href="/how-it-works">
                <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-8 text-sm font-medium text-zinc-900 ring-1 ring-inset ring-zinc-200 transition-all hover:bg-zinc-50 dark:bg-white/5 dark:text-white dark:ring-white/10 dark:hover:bg-white/10">
                  Learn How It Works
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
