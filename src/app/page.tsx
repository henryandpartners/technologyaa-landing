"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Technology", href: "#technology" },
  { label: "Contact", href: "#contact" },
];

const techCards = [
  {
    title: "Brain-Organoid Interfaces",
    desc: "Low-cost acquisition systems for neural organoid electrophysiology — bridging silicon and biology.",
  },
  {
    title: "Intan-chip MEA Headstages",
    desc: "Custom multi-electrode array adapters and headstages for high-fidelity neural recording.",
  },
  {
    title: "Neuro-AI Integration",
    desc: "Real-time signal processing pipelines merging wet-lab neuroscience with machine intelligence.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Nav ── */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#08090a]/80 backdrop-blur-md">
        <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex-shrink-0">
            <Image
              src="/logo-light.svg"
              alt="TECHNOLOGYAA"
              width={160}
              height={26}
              className="h-6 w-auto"
              priority
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#9ca3af] hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-[#e5e7eb] transition-colors duration-200"
            >
              Get in touch
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-[#9ca3af]"
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <path d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/5 bg-[#08090a] px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm text-[#9ca3af] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-block text-sm px-4 py-2 rounded-full bg-white text-black font-medium"
            >
              Get in touch
            </a>
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-6">
        {/* Subtle radial glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#3b82f6]/[0.04] rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="animate-fade-up text-xs tracking-[0.2em] uppercase text-[#6b7280] mb-6">
            Technology for Humanity
          </p>
          <h1 className="animate-fade-up animate-fade-up-delay-1 text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
            Building the interface
            <br />
            between mind and machine
          </h1>
          <p className="animate-fade-up animate-fade-up-delay-2 mt-6 max-w-2xl mx-auto text-base md:text-lg text-[#9ca3af] leading-relaxed">
            Open-source neurotechnology for brain-organoid electrophysiology —
            designed for researchers, built for humanity.
          </p>
          <div className="animate-fade-up animate-fade-up-delay-3 mt-10 flex items-center justify-center gap-4">
            <a
              href="#technology"
              className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-[#e5e7eb] transition-colors duration-200"
            >
              Explore our tech
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-white/10 text-sm font-medium text-white hover:bg-white/5 transition-colors duration-200"
            >
              Contact us
            </a>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="px-6 py-20 md:py-28 border-t border-white/5">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7280] mb-4">About</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-6">
            Open tools for the brain
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-[#9ca3af] leading-relaxed">
            <p>
              TECHNOLOGYAA builds accessible, low-cost hardware and software for
              neural electrophysiology. From custom MEA headstages to
              brain-organoid acquisition systems, every tool is designed to
              lower the barrier to entry for neuroscience research.
            </p>
            <p>
              Based in Bangkok and Abu Dhabi, we serve researchers across Asia
              and the Middle East — providing equipment, consultation, and
              open-source designs that anyone can replicate, modify, and
              improve.
            </p>
          </div>
        </div>
      </section>

      {/* ── Technology ── */}
      <section id="technology" className="px-6 py-20 md:py-28 border-t border-white/5">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7280] mb-4">Technology</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-12">
            What we build
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {techCards.map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl border border-white/5 bg-[#111317] p-6 hover:border-white/10 transition-colors duration-300"
              >
                {/* Icon placeholder */}
                <div className="w-10 h-10 rounded-lg bg-[#3b82f6]/10 flex items-center justify-center mb-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="px-6 py-20 md:py-28 border-t border-white/5">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs tracking-[0.2em] uppercase text-[#6b7280] mb-4">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-12">
            Let&apos;s work together
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm text-[#9ca3af] mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full rounded-lg border border-white/10 bg-[#111317] px-4 py-2.5 text-sm text-white placeholder:text-[#4b5563] focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-[#9ca3af] mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full rounded-lg border border-white/10 bg-[#111317] px-4 py-2.5 text-sm text-white placeholder:text-[#4b5563] focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-[#9ca3af] mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-lg border border-white/10 bg-[#111317] px-4 py-2.5 text-sm text-white placeholder:text-[#4b5563] focus:outline-none focus:border-white/30 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-white text-black text-sm font-medium py-2.5 hover:bg-[#e5e7eb] transition-colors duration-200"
              >
                Send message
              </button>
            </form>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <p className="text-sm text-[#6b7280] mb-1">Email</p>
                <a
                  href="mailto:info@technologyaa.com"
                  className="text-white hover:text-[#3b82f6] transition-colors"
                >
                  info@technologyaa.com
                </a>
              </div>
              <div>
                <p className="text-sm text-[#6b7280] mb-1">Phone</p>
                <a
                  href="tel:+66619416555"
                  className="text-white hover:text-[#3b82f6] transition-colors"
                >
                  (+66) 61 941 6555
                </a>
              </div>
              <div>
                <p className="text-sm text-[#6b7280] mb-1">Locations</p>
                <p className="text-white">Bangkok — Abu Dhabi</p>
              </div>
              <div>
                <p className="text-sm text-[#6b7280] mb-1">Hours</p>
                <p className="text-white">Mon–Fri: 9AM–8PM</p>
                <p className="text-white">Sat–Sun: 10AM–5PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 px-6 py-8">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#4b5563]">
          <span>© 2026 TECHNOLOGYAA — Designed by Henry & Partners</span>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-[#9ca3af] transition-colors">
              About
            </a>
            <a href="#technology" className="hover:text-[#9ca3af] transition-colors">
              Technology
            </a>
            <a href="#contact" className="hover:text-[#9ca3af] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
