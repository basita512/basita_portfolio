"use client";

import { motion } from "motion/react";

const RESUME_LINK = process.env.NEXT_PUBLIC_RESUME_LINK || "#";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4"
    >
      <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-black/50 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md">
        <a
          href="#hero"
          aria-label="Basita Tashfeen"
          className="relative flex h-9 w-9 items-center justify-center rounded-full"
        >
          <span className="absolute inset-0 rounded-full border border-white/25" />
          <span className="font-serif relative text-[13px] italic leading-none">BT</span>
        </a>
        <span className="mx-1 hidden h-5 w-px bg-white/15 sm:block" />
        <a href="#hero" className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-white sm:text-sm">
          Home
        </a>
        <a href="#experience" className="rounded-full px-3 py-1.5 text-xs text-white/70 transition hover:text-white sm:text-sm">
          Work
        </a>
        <a href="#projects" className="rounded-full px-3 py-1.5 text-xs text-white/70 transition hover:text-white sm:text-sm">
          Projects
        </a>
        <a
          href={RESUME_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full px-3 py-1.5 text-xs text-white/70 transition hover:text-white sm:text-sm"
        >
          Resume
        </a>
        <a
          href="#contact"
          className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm"
        >
          Say hi
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3 w-3" aria-hidden>
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
      </nav>
    </motion.header>
  );
}
