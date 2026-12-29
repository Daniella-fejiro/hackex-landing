"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";

const links = ["Product", "How It Works", "For Businesses", "Pricing", "FAQ"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#111318]/90 backdrop-blur-lg"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <Image src="/logo.jpg" alt="HackEx" width={36} height={36} />
          <p className="font-heading text-sm font-bold text-white">
            Security made Easy
          </p>
        </div>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
              className="text-sm text-[#A0A4AD] transition hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="https://hackex.dev/login" className="text-sm text-white">
            Log In
          </a>
          <a
            href="https://hackex.dev/check"
            className="rounded-lg bg-[#53E08B] px-5 py-2.5 text-sm font-semibold text-[#111318] transition hover:bg-[#3dcc76]"
          >
            Check a Link
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="flex flex-col gap-5 border-t border-white/10 px-5 py-6 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
              onClick={() => setOpen(false)}
              className="text-sm text-[#A0A4AD] hover:text-white"
            >
              {link}
            </a>
          ))}
          <a href="https://hackex.dev" className="text-white">
            Log In
          </a>
          <a
            href="https://hackex.dev"
            className="rounded-lg bg-[#53E08B] px-5 py-3 text-center font-semibold text-[#111318]"
          >
            Check a Link
          </a>
        </motion.nav>
      )}
    </motion.header>
  );
}