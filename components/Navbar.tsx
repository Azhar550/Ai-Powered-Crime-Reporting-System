"use client";
import { useState } from "react";
import MobileMenu from "./MobileMenu";
import ThemeToggleSimple from "./ThemeToggleSimple";
import AnimatedNavLink from "./AnimatedNavLink";
import Link from "next/link";
// import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full border-b border-zinc-200/60 dark:border-white/5 bg-white/80 dark:bg-black/60 backdrop-blur-xl z-50 transition-colors">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-3">
              <Link href="/" className="group flex items-center space-x-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
                  <svg
                    className="h-5 w-5 text-white"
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
                </div>
                <span className="relative text-lg font-extrabold bg-gradient-to-r from-sky-400 via-blue-500 to-sky-400 bg-clip-text text-transparent animate-gradient">
                  SafeReport
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-sky-400 to-blue-600 transition-transform duration-300 group-hover:scale-x-100" />
                </span>
              </Link>
            </div>

            {/* Main Navigation */}
            <div className="hidden md:flex items-center space-x-3">
              <AnimatedNavLink
                href="/"
                className="px-3 py-1 text-sm font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
              >
                Home
              </AnimatedNavLink>
              <AnimatedNavLink
                href="/auth/signup"
                className="px-3 py-1 text-sm font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
              >
                Sign Up
              </AnimatedNavLink>
              <AnimatedNavLink
                href="/submit-report"
                className="px-3 py-1 text-sm font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
              >
                Submit Report
              </AnimatedNavLink>
              <AnimatedNavLink
                href="/track-report"
                className="px-3 py-1 text-sm font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
              >
                Track Report
              </AnimatedNavLink>
              <AnimatedNavLink
                href="/how-it-works"
                className="px-3 py-1 text-sm font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
              >
                How It Works
              </AnimatedNavLink>
              <AnimatedNavLink
                href="/resources"
                className="px-3 py-1 text-sm font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
              >
                Resources
              </AnimatedNavLink>
              <AnimatedNavLink
                href="/about"
                className="px-3 py-1 text-sm font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
              >
                About Us
              </AnimatedNavLink>
            </div>

            {/* Emergency Button and Theme Toggle */}
            <div className="flex items-center space-x-4">
              <ThemeToggleSimple />
              <AnimatedNavLink
                href="/contact"
                className="hidden md:inline-flex px-3 py-1 text-sm font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
              >
                Contact
              </AnimatedNavLink>
              <button className="hidden md:flex group h-9 items-center gap-2 rounded-full bg-red-500/10 pl-4 pr-5 text-sm font-medium text-red-500 ring-1 ring-inset ring-red-500/20 transition-all hover:bg-red-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                Emergency: 15
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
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
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}