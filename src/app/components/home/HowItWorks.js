
"use client";

import { motion } from "motion/react";

const journeys = [
  {
    label: "FOR EVERYONE",
    title: "Checking a link",
    description:
      "Not sure about a link? Find out what's behind it before you click.",
    steps: [
      {
        number: "01",
        title: "Paste your link",
        description:
          "Found a link that doesn't look quite right? Paste it into HackEx. No need to click it first.",
      },
      {
        number: "02",
        title: "Run a security check",
        description:
          "We'll analyse the link for signs of phishing and other suspicious activity.",
      },
      {
        number: "03",
        title: "Know before you click",
        description:
          "Review your security results and decide whether the link is safe to visit.",
      },
    ],
    cta: "Check a link",
    href: "https://hackex.dev/check",
    accent: "text-hackex-green",
    background: "bg-hackex-green/5",
  },
  {
    label: "FOR BUSINESSES",
    title: "Protecting your business",
    description:
      "Your business deserves more than a one-time security check. Keep your digital assets under watch.",
    steps: [
      {
        number: "01",
        title: "Add your systems",
        description:
          "Bring your websites, applications and servers into HackEx to start monitoring what matters.",
      },
      {
        number: "02",
        title: "Uncover security gaps",
        description:
          "Scan your digital assets to identify weaknesses before they become bigger problems.",
      },
      {
        number: "03",
        title: "Stay ahead of risks",
        description:
          "Monitor your systems, track their security status and know when something needs attention.",
      },
    ],
    cta: "Run a Free Scan for your Application",
    href: "https://hackex.dev/#",
    accent: "text-hackex-green",
    background: "bg-hackex-green/5",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="overflow-hidden bg-hackex-bg px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px]">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-hackex-green">
            03 · HOW IT WORKS
          </p>

          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            One quick check.
            <span className="text-hackex-green">
              {" "}Or protection that keeps going.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-hackex-muted sm:text-lg">
            Whether you're unsure about a link or responsible
            for securing business systems, HackEx gives you
            a clear place to start.
          </p>
        </motion.div>

        {/* Journey cards */}
        <div className="grid gap-7 lg:grid-cols-2">
          {journeys.map((journey, index) => (
            <motion.div
              key={journey.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group rounded-2xl border border-hackex-border bg-hackex-panel p-6 transition duration-300 hover:border-hackex-green/40 sm:p-8"
            >
              {/* Card heading */}
              <div className="mb-9">
                <span className="inline-flex rounded-full border border-hackex-green/20 bg-hackex-green/5 px-3 py-1.5 text-[11px] font-bold tracking-widest text-hackex-green">
                  {journey.label}
                </span>

                <h3 className="mt-5 font-heading text-2xl font-bold sm:text-3xl">
                  {journey.title}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-hackex-muted sm:text-base">
                  {journey.description}
                </p>
              </div>

              {/* Steps */}
              <div className="space-y-0">
                {journey.steps.map((step, stepIndex) => (
                  <div
                    key={step.number}
                    className="relative flex gap-5 pb-8 last:pb-0"
                  >
                    {/* Number and connector */}
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hackex-green/20 bg-hackex-green/5 font-heading text-sm font-bold text-hackex-green">
                        {step.number}
                      </div>

                      {stepIndex !== 2 && (
                        <div className="mt-2 w-px flex-1 bg-hackex-border" />
                      )}
                    </div>

                    {/* Step content */}
                    <div className="pb-1">
                      <h4 className="font-semibold text-white">
                        {step.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-hackex-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a
                href={journey.href}
                className="mt-9 inline-flex items-center gap-2 rounded-lg bg-hackex-green px-5 py-3 text-sm font-semibold text-hackex-bg transition hover:bg-hackex-hover"
              >
                {journey.cta}
                <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Closing line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 text-center text-sm text-hackex-muted"
        >
          Better visibility. Smarter decisions. A safer digital experience.
        </motion.p>

      </div>
    </section>
  );
}
