import AnimatedNavLink from "./AnimatedNavLink";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm transition-colors"
        onClick={onClose}
      />

      {/* Menu content */}
      <div className="fixed right-0 top-0 h-full w-64 bg-white p-6 shadow-xl dark:bg-zinc-900 transition-colors">
        <div className="flex flex-col space-y-6">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="p-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col space-y-4">
            <AnimatedNavLink
              href="/"
              onNavigate={onClose}
              className="w-full justify-start px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Home
            </AnimatedNavLink>
            <AnimatedNavLink
              href="/auth/signup"
              onNavigate={onClose}
              className="w-full justify-start px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Sign Up
            </AnimatedNavLink>
            <AnimatedNavLink
              href="/submit-report"
              onNavigate={onClose}
              className="w-full justify-start px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Submit Report
            </AnimatedNavLink>
            <AnimatedNavLink
              href="/track-report"
              onNavigate={onClose}
              className="w-full justify-start px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Track Report
            </AnimatedNavLink>
            <AnimatedNavLink
              href="/how-it-works"
              onNavigate={onClose}
              className="w-full justify-start px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              How It Works
            </AnimatedNavLink>
            <AnimatedNavLink
              href="/resources"
              onNavigate={onClose}
              className="w-full justify-start px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Resources
            </AnimatedNavLink>
            <AnimatedNavLink
              href="/contact"
              onNavigate={onClose}
              className="w-full justify-start px-3 py-2 text-sm text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Contact
            </AnimatedNavLink>
          </nav>
        </div>
      </div>
    </div>
  );
}
