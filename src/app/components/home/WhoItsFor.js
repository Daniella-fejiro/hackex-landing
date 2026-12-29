
"use client";

import { motion } from "motion/react";

const audiences = [
  {
    number: "01",
    title: "Founders",
    subtitle: "BUILD WITH CONFIDENCE",
    description:
      "You're busy building a business. The last thing you need is a security issue that puts your customers, reputation or operations at risk.",
    benefit:
      "Get visibility into your business's security and address potential weaknesses before they become bigger problems.",
    tags: ["Business security", "Risk visibility"],
  },
  {
    number: "02",
    title: "Developers",
    subtitle: "BUILD MORE SECURELY",
    description:
      "You write the code, ship the features and build the products people rely on. But what happens when a vulnerability slips through?",
    benefit:
      "Check suspicious links and identify security weaknesses in your digital assets without adding unnecessary complexity.",
    tags: ["Link analysis", "Vulnerability checks"],
  },
  {
    number: "03",
    title: "Infrastructure teams",
    subtitle: "KEEP SYSTEMS IN CHECK",
    description:
      "You're responsible for keeping websites, applications and servers available, secure and running as they should.",
    benefit:
      "Monitor your digital infrastructure, uncover security gaps and stay informed about issues that need your attention.",
    tags: ["Asset monitoring", "Security insights"],
  },
];

export default function WhoItsFor() {
  return (
    <section id="who-its-for" className="overflow-hidden bg-hackex-bg px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px]">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-hackex-green">
            04 · WHO IT'S FOR
          </p>

          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Security that grows
            <span className="text-hackex-green"> with your business.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-hackex-muted sm:text-lg">
            Whether you're building a business, developing
            products or managing infrastructure, security
            shouldn't be an afterthought. HackEx helps you
            see the risks and make more informed decisions.
          </p>
        </motion.div>

        {/* Audience cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              className="group flex flex-col rounded-2xl border border-hackex-border bg-hackex-panel p-6 transition duration-300 hover:-translate-y-1 hover:border-hackex-green/40 sm:p-7"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-heading text-sm font-bold text-hackex-green">
                  {audience.number}
                </span>

                <span className="rounded-full border border-hackex-border px-3 py-1.5 text-[10px] font-semibold tracking-widest text-hackex-muted">
                  {audience.subtitle}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold">
                {audience.title}
              </h3>

              <p className="mt-5 text-sm leading-7 text-hackex-muted">
                {audience.description}
              </p>

              <div className="my-7 h-px bg-hackex-border" />

              <p className="text-sm leading-7 text-white/90">
                {audience.benefit}
              </p>

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap gap-2">
                  {audience.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-hackex-green/5 px-3 py-2 text-xs text-hackex-green"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing statement */}
        <p className="mt-12 text-center text-sm leading-7 text-hackex-muted">
          Different responsibilities. One shared priority:{" "}
          <span className="font-semibold text-hackex-green">
            staying secure.
          </span>
        </p>

      </div>
    </section>
  );
}
