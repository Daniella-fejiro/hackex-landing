
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What exactly is HackEx?",
    answer:
      "HackEx is a security platform that helps you identify and respond to digital threats. You can check suspicious links and files, scan websites and code, and monitor your business infrastructure for security issues.",
  },
  {
    question: "What can I check with HackEx?",
    answer:
      "You can check suspicious links and files before opening them. For deeper security checks, HackEx can scan websites, APIs, uploaded code and connected repositories to uncover vulnerabilities and potential security risks.",
  },
  {
    question: "Do I need to create an account to check a link?",
    answer:
      "No. You can run a free scan without creating an account. Simply submit a link or file and let HackEx check it. You can create a workspace later when you need more advanced security features.",
  },
  {
    question: "Does a safe result mean a link or website is completely secure?",
    answer:
      "Not necessarily. A scan gives you useful information about potential threats, but no security tool can guarantee that something is completely safe. A quick scan may miss certain issues or occasionally flag a false alarm. Always consider the result alongside other security precautions.",
  },
  {
    question: "What happens to my uploaded code and data?",
    answer:
      "HackEx scans uploaded code and then deletes it. Detected passwords and security keys are masked. For workspace scans, findings and audit records are retained while your account is active. You can read the Privacy Policy for more details about data handling.",
  },
  {
    question: "Can HackEx monitor and protect my business continuously?",
    answer:
      "Yes. With the appropriate plan, you can connect your websites, repositories and servers for ongoing monitoring. HackEx can detect new threats, alert your team and help you respond through features like Live Watch and Threat Stop.",
  },
  {
    question: "Will HackEx fix security issues automatically?",
    answer:
      "HackEx can generate code fixes and open pull requests for your review. It can also contain certain threats through Threat Stop. You choose the level of automation, from manual approval to supported automatic actions. Actions are logged and designed to be reversible.",
  },
  {
    question: "Can I scan a website that I don't own?",
    answer:
      "You can check a suspicious link someone sent you. However, actively scanning, probing or monitoring a website, server or other infrastructure requires ownership or explicit written permission. HackEx must only be used on systems you're authorised to test.",
  },
  {
    question: "Can HackEx scan websites that aren't publicly accessible?",
    answer:
      "Yes. The HackEx desktop app supports scans of local development environments, staging sites, private IP addresses and VPN-only networks. The desktop app is currently in beta for Windows and macOS.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="faq"
      className="bg-hackex-bg px-5 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32 lg:h-fit"
          >
            <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-hackex-green">
              06 · FAQ
            </p>

            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Got questions?
              <span className="block text-hackex-green">
                We've got answers.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-hackex-muted">
              It's okay to have questions before trusting a security tool.
              Here's what you should know before getting started with HackEx.
            </p>

            <a
              href="https://hackex.dev/check"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-hackex-green px-6 py-3 font-semibold text-hackex-bg transition hover:bg-hackex-hover"
            >
              Try a free scan <span>→</span>
            </a>
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <motion.div
                  key={faq.question}
                  layout
                  className="overflow-hidden rounded-xl border border-hackex-border bg-hackex-panel"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-sm font-semibold leading-6 text-white sm:text-base">
                      {faq.question}
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="shrink-0 text-hackex-green"
                    >
                      <ChevronDown size={20} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.3, ease: "easeInOut" },
                          opacity: { duration: 0.2 },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 text-sm leading-7 text-hackex-muted sm:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-20 border-t border-hackex-border pt-8 text-center">
          <p className="text-sm text-hackex-muted">
            Still have questions?{" "}
            <a
              href="https://hackex.dev"
              className="font-semibold text-hackex-green transition hover:text-white"
            >
              Get in touch with HackEx →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
