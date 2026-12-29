
"use client";

import { motion } from "motion/react";
import { Link2, ScanSearch, Activity, ArrowUpRight } from "lucide-react";

const features = [
  {
    number: "01",
    title: "Check links",
    description:
      "Before you click, find out if a link is safe or could expose you to phishing and online threats.",
    icon: Link2,
    tag: "LINK SECURITY",
  },
  {
    number: "02",
    title: "Find weaknesses",
    description:
      "Discover the security gaps in your website or application and fix them before attackers take advantage.",
    icon: ScanSearch,
    tag: "VULNERABILITY SCANNING",
  },
  {
    number: "03",
    title: "Monitor systems",
    description:
      "Keep track of your servers and services, catch downtime early and know when something needs your attention.",
    icon: Activity,
    tag: "SYSTEM MONITORING",
  },
];

export default function Platform() {
  return (
    <section
      id="product"
      className="bg-hackex-bg px-5 py-24 sm:py-30"
    >
      <div className="mx-auto max-w-[1200px]">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-4 text-sm font-semibold tracking-widest text-hackex-green">
            02 · PLATFORM
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            One platform. Multiple layers of protection.
          </h2>

          <p className="mt-5 text-base leading-7 text-hackex-muted">
            From suspicious links to vulnerable systems,
            get the visibility you need to stay one step
            ahead of security risks.
          </p>

          <p className="mt-5 text-base leading-7 text-hackex-muted">
            Your digital security goes beyond the links you click. 
            Your website, applications and servers need attention too. 
            HackEx brings these security checks and protection tools together.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-hackex-border bg-hackex-panel p-7 transition-colors hover:border-hackex-green/40"
              >
                <div className="mb-12 flex items-center justify-between">
                  <div className="rounded-xl bg-hackex-green/10 p-3">
                    <Icon
                      size={25}
                      className="text-hackex-green"
                    />
                  </div>

                  <span className="text-sm text-hackex-muted">
                    {feature.number}
                  </span>
                </div>

                <p className="mb-3 text-[10px] font-semibold tracking-[0.15em] text-hackex-green">
                  {feature.tag}
                </p>

                <h3 className="mb-3 text-xl font-bold text-hackex-text">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-hackex-muted">
                  {feature.description}
                </p>

                <div className="mt-7 flex justify-end">
                  <ArrowUpRight
                    size={19}
                    className="text-hackex-muted transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-hackex-green"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
