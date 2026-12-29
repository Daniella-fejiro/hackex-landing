
"use client";

import { motion } from "motion/react";

const pricingUrl = "https://hackex.dev/pricing?currency=ngn";

const plans = [
  {
    name: "Free Scan",
    price: "₦0",
    period: "Free forever",
    description: "Get a first look at your security posture.",
    features: [
      "Website and code scanning",
      "Security score out of 100",
      "Detailed findings and evidence",
      "No account required",
    ],
    cta: "Start scanning",
    featured: false,
  },
  {
    name: "Workspace",
    price: "₦15,000",
    period: "per month",
    description: "More visibility into the security of your assets.",
    features: [
      "25 AI explanations monthly",
      "HEX AI co-pilot",
      "Centralised asset workspace",
      "GitHub push and PR checks",
      "Incident inbox and audit trail",
    ],
    cta: "Explore Workspace",
    featured: false,
  },
  {
    name: "Pro",
    price: "₦75,000",
    period: "per month",
    description: "Continuous protection for growing teams.",
    features: [
      "100 AI explanations monthly",
      "Up to 5 team seats",
      "10 monitored websites",
      "Live Watch and Threat Stop",
      "AI code-fix pull requests",
      "Real-time security alerts",
    ],
    cta: "Get Pro",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "Tailored to your needs",
    description: "Advanced security built around your organisation.",
    features: [
      "Everything in Pro",
      "Unlimited seats and sites",
      "Dedicated deployment options",
      "Custom security policies",
      "Dedicated engineer and SLA",
    ],
    cta: "Contact sales",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="overflow-hidden bg-hackex-bg px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px]">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-hackex-green">
            05 · PRICING
          </p>

          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Protection that fits
            <span className="text-hackex-green">
              {" "}your needs.
            </span>
          </h2>

          <p className="mt-6 text-base leading-7 text-hackex-muted sm:text-lg">
            Start with a free security scan. Get more visibility
            with Workspace, unlock continuous protection with
            Pro, or get a solution built around your organisation.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 ${
                plan.featured
                  ? "border-hackex-green bg-hackex-green/[0.06]"
                  : "border-hackex-border bg-hackex-panel hover:border-hackex-green/40"
              }`}
            >
              {plan.featured && (
                <span className="mb-5 w-fit rounded-full bg-hackex-green px-3 py-1.5 text-[10px] font-bold tracking-wider text-hackex-bg">
                  ADVANCED PROTECTION
                </span>
              )}

              <h3 className="font-heading text-xl font-bold">
                {plan.name}
              </h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-hackex-muted">
                {plan.description}
              </p>

              <div className="mt-6">
                <p className="font-heading text-3xl font-bold tracking-tight">
                  {plan.price}
                </p>
                <p className="mt-1 text-xs text-hackex-muted">
                  {plan.period}
                </p>
              </div>

              <div className="my-7 h-px bg-hackex-border" />

              <ul className="flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-5 text-hackex-muted"
                  >
                    <span className="mt-0.5 text-hackex-green">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={pricingUrl}
                className={`mt-8 flex items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-hackex-green text-hackex-bg hover:bg-hackex-hover"
                    : "border border-hackex-border text-white hover:border-hackex-green hover:text-hackex-green"
                }`}
              >
                {plan.cta} →
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-hackex-muted">
          Prices shown in Nigerian Naira. Plan details and
          billing are managed on the official HackEx platform.
        </p>

      </div>
    </section>
  );
}
