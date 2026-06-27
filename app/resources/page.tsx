import Link from "next/link";

export default function Resources() {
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
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              Help & Support
            </div>

            <h1 className="mt-8 bg-gradient-to-b from-white to-white/80 bg-clip-text text-5xl font-bold tracking-tight text-transparent">
              Resources & Support
              <span className="block text-2xl mt-4 bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                Everything You Need to Stay Safe
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Access emergency contacts, safety tips, legal information, and
              support services to help you navigate difficult situations.
            </p>
          </div>

          {/* Emergency Contacts */}
          <div className="mt-24">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-12 transition-colors">
              Emergency Contacts
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Emergency Services",
                  number: "15",
                  description:
                    "For immediate life-threatening emergencies requiring police, fire, or medical assistance.",
                  icon: (
                    <svg
                      className="h-6 w-6 text-red-400"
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
                  urgent: true,
                },
                {
                  title: "National Crime Helpline",
                  number: "1800-XXX-XXXX",
                  description:
                    "24/7 support for reporting non-emergency crimes and getting guidance.",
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
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  ),
                  urgent: false,
                },
                {
                  title: "Domestic Violence Hotline",
                  number: "1800-XXX-SAFE",
                  description:
                    "Confidential support for victims of domestic violence and abuse.",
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
                  urgent: false,
                },
                {
                  title: "Cybercrime Reporting",
                  number: "1800-XXX-CYBER",
                  description:
                    "Report online fraud, identity theft, and other cybercrimes.",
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
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  ),
                  urgent: false,
                },
              ].map((contact, i) => (
                <div
                  key={i}
                  className={`group relative overflow-hidden rounded-2xl p-6 transition-all ${
                    contact.urgent
                      ? "bg-red-500/5 border border-red-500/20 hover:bg-red-500/10"
                      : "bg-zinc-100 hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800/80"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-b to-transparent opacity-0 transition-opacity group-hover:opacity-100 ${
                      contact.urgent ? "from-red-500/10" : "from-sky-500/10"
                    }`}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`inline-flex rounded-xl p-3 ${
                          contact.urgent
                            ? "bg-red-500/10"
                            : "bg-sky-500/10"
                        }`}
                      >
                        {contact.icon}
                      </div>
                      {contact.urgent && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                          URGENT
                        </span>
                      )}
                    </div>
                    <h3 className="mb-2 text-xl font-medium text-zinc-900 dark:text-white">
                      {contact.title}
                    </h3>
                    <div
                      className={`mb-3 text-2xl font-bold ${
                        contact.urgent ? "text-red-400" : "text-sky-400"
                      }`}
                    >
                      {contact.number}
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {contact.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Tips */}
          <div className="mt-24">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-12 transition-colors">
              Crime Prevention & Safety Tips
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Personal Safety",
                  tips: [
                    "Stay aware of your surroundings",
                    "Trust your instincts",
                    "Keep emergency contacts handy",
                    "Share your location with trusted contacts",
                  ],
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
                  title: "Home Security",
                  tips: [
                    "Install quality locks and alarms",
                    "Keep doors and windows secured",
                    "Use outdoor lighting",
                    "Don't advertise valuables",
                  ],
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
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                  ),
                },
                {
                  title: "Online Safety",
                  tips: [
                    "Use strong, unique passwords",
                    "Enable two-factor authentication",
                    "Be cautious with personal information",
                    "Verify before clicking links",
                  ],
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
              ].map((category, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-2xl bg-zinc-100 p-6 transition-all hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800/80"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-4 inline-flex rounded-xl bg-sky-500/10 p-3">
                      {category.icon}
                    </div>
                    <h3 className="mb-4 text-lg font-medium text-zinc-900 dark:text-white">
                      {category.title}
                    </h3>
                    <ul className="space-y-2">
                      {category.tips.map((tip, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                        >
                          <svg
                            className="h-5 w-5 flex-shrink-0 text-sky-400 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legal Information */}
          <div className="mt-24 rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-8 md:p-12 transition-colors">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white text-center mb-8 transition-colors">
              Legal Information & Your Rights
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Witness Protection",
                  description:
                    "Learn about witness protection programs and how they can keep you safe when reporting serious crimes.",
                },
                {
                  title: "Victim Rights",
                  description:
                    "Understand your rights as a crime victim, including compensation, support services, and legal protections.",
                },
                {
                  title: "Anonymous Reporting Laws",
                  description:
                    "Know your legal protections when making anonymous reports and how the law safeguards your identity.",
                },
                {
                  title: "Evidence Guidelines",
                  description:
                    "Learn what constitutes valid evidence and how to properly document incidents for law enforcement.",
                },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-xl bg-white shadow-sm ring-1 ring-zinc-200/60 dark:bg-zinc-800/60 dark:ring-white/10 transition-colors">
                  <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Support Services */}
          <div className="mt-24">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-12 transition-colors">
              Support Services
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Counseling Services",
                  description: "Professional mental health support for trauma victims",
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
                {
                  title: "Legal Aid",
                  description: "Free or low-cost legal assistance for victims",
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
                        d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                      />
                    </svg>
                  ),
                },
                {
                  title: "Crisis Intervention",
                  description: "Immediate support during emergency situations",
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
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  ),
                },
                {
                  title: "Victim Advocacy",
                  description: "Navigate the justice system with expert guidance",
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
                {
                  title: "Financial Assistance",
                  description: "Compensation programs for crime victims",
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
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ),
                },
                {
                  title: "Community Programs",
                  description: "Local support groups and community resources",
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
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  ),
                },
              ].map((service, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-2xl bg-zinc-100 p-6 transition-all hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800/80"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-4 inline-flex rounded-xl bg-sky-500/10 p-3">
                      {service.icon}
                    </div>
                    <h3 className="mb-2 text-lg font-medium text-zinc-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Educational Resources */}
          <div className="mt-24 rounded-2xl bg-gradient-to-br from-sky-500/5 to-blue-500/5 p-8 md:p-12 border border-sky-500/20 dark:from-sky-500/10 dark:to-blue-500/10 transition-colors">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white text-center mb-8 transition-colors">
              Educational Materials
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "Understanding Different Types of Crime",
                "How to Document Evidence Safely",
                "Recognizing Warning Signs of Criminal Activity",
                "Digital Privacy and Security Best Practices",
                "What Happens After You File a Report",
                "Supporting Someone Who's Been Victimized",
              ].map((resource, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white shadow-sm ring-1 ring-zinc-200/60 hover:bg-zinc-50 dark:bg-zinc-900/50 dark:ring-white/10 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  <svg
                    className="h-5 w-5 flex-shrink-0 text-sky-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                  <span className="text-sm text-zinc-700 dark:text-white">{resource}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-24 mb-20 text-center">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 transition-colors">
              Need Help Right Now?
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
              If you're in immediate danger, call emergency services. For
              non-emergency situations, submit an anonymous report through our
              secure platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group flex h-12 items-center justify-center gap-2 rounded-full bg-red-500/10 px-8 text-sm font-medium text-red-500 ring-1 ring-inset ring-red-500/20 transition-all hover:bg-red-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                Emergency: 15
              </button>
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
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
