
"use client";

import { useState } from "react";
import Link from "next/link";

const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description: "Experience exceptional performance with optimized modern technology.",
  },
  {
    icon: "🎨",
    title: "Beautiful Design",
    description: "Clean, intuitive interfaces designed to make every interaction enjoyable.",
  },
  {
    icon: "🔒",
    title: "Secure & Reliable",
    description: "Built with security and reliability at the heart of everything.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#09090f] text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Nova<span className="text-violet-400">.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <button className="hidden rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium transition hover:bg-violet-500 md:block">
            Get Started →
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-4 border-t border-white/10 p-6 text-gray-300 md:hidden">
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-28 text-center md:py-40">
        <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <span className="mb-8 inline-block rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
            ✨ Introducing Nova 2.0
          </span>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Build something
            <span className="block text-violet-400">
              extraordinary.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            A smarter way to bring your ideas to life.
            Create, innovate and grow with tools designed
            for the next generation.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <button className="rounded-lg bg-violet-600 px-7 py-3.5 font-semibold transition hover:bg-violet-500">
              Explore Platform →
            </button>
            <button className="rounded-lg border border-white/15 px-7 py-3.5 font-semibold transition hover:bg-white/10">
              Learn More
            </button>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            No credit card required · Free to explore
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-10 text-center md:grid-cols-4">
          {[
            ["10K+", "Active Users"],
            ["99.9%", "Uptime"],
            ["50+", "Integrations"],
            ["24/7", "Support"],
          ].map(([number, label]) => (
            <div key={label}>
              <h2 className="text-3xl font-bold">{number}</h2>
              <p className="mt-2 text-sm text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-violet-400">
              Why Nova
            </p>
            <h2 className="text-4xl font-bold md:text-5xl">
              Everything you need.
            </h2>
            <p className="mt-5 text-gray-400">
              Powerful features. Simple experiences. Better results.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-2 hover:border-violet-500/50 hover:bg-violet-500/[0.05]"
              >
                <div className="mb-6 text-4xl">{feature.icon}</div>
                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="leading-7 text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-900/50 to-indigo-900/30 px-8 py-20 text-center">
          <h2 className="text-4xl font-bold">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-gray-300">
            Turn your next big idea into something extraordinary.
            Start building today.
          </p>
          <button
            id="contact"
            className="mt-9 rounded-lg bg-white px-8 py-3.5 font-semibold text-black transition hover:bg-gray-200"
          >
            Let's Get Started →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>© 2026 Nova. All rights reserved.</p>
          <p>Designed with passion. Built with Next.js.</p>
        </div>
      </footer>
    </main>
  );
}
