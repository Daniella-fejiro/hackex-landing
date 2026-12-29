
"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-hackex-bg px-5 py-10 sm:py-10">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-xl"
        >
          <p className="mb-6 text-sm font-semibold tracking-widest text-hackex-green">
            WATCH · DETECT · CONTAIN
          </p>

          <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            That link you're about to press looks safe.
            <span className="text-hackex-green"> But is it?</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-hackex-muted sm:text-lg">
            Check your links for phishing and protect your
            websites, applications and servers from security risks.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <motion.a
              href="https://hackex.dev/check"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-lg bg-hackex-green px-7 py-3.5 font-semibold text-hackex-bg transition hover:bg-hackex-hover"
            >
              Check a Link →
            </motion.a>

            <span className="text-sm text-hackex-muted">
              Quick security checks. Less guesswork.
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-5 rounded-3xl bg-[rgba(83,224,139,0.07)] blur-3xl" />

          <video
            src="/hackex_promo_1080p.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="relative w-full rounded-2xl border border-hackex-border bg-hackex-panel shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}
