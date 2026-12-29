
"use client";

import { motion } from "motion/react";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-hackex-bg px-5 py-24 sm:py-32">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgba(83,224,139,0.08)] blur-[120px]" />

      <div className="relative mx-auto max-w-4xl text-center">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-7 text-sm font-semibold tracking-[0.2em] text-hackex-green">
            YOUR SECURITY STARTS HERE
          </p>

          <h2 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
            Don't guess.
            <span className="block text-hackex-green">
              Check first.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-hackex-muted sm:text-lg">
            Whether it's a link you received or a website
            you've built, take the first step towards better
            security with HackEx.
          </p>

          <div className="mt-10 flex flex-col items-center gap-5">
            <motion.a
              href="https://hackex.dev/check"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-lg bg-hackex-green px-8 py-4 font-semibold text-hackex-bg shadow-[0_0_35px_rgba(83,224,139,0.15)] transition hover:bg-hackex-hover"
            >
              Run a free security check
              <span aria-hidden="true">→</span>
            </motion.a>

            <a
              href="https://hackex.dev/pricing?currency=ngn"
              className="text-sm text-hackex-muted transition hover:text-hackex-green"
            >
              Looking to protect your business?{" "}
              <span className="font-semibold text-hackex-green">
                Explore plans →
              </span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
