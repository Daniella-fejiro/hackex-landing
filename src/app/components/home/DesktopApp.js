
"use client";

import { motion } from "motion/react";
import {
  Monitor,
  Network,
  RefreshCw,
  Download,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const benefits = [
  {
    icon: Monitor,
    title: "Scan while you build",
    description:
      "Test your localhost and staging environments before making your application publicly accessible.",
  },
  {
    icon: Network,
    title: "Reach private networks",
    description:
      "Scan private IP addresses and VPN-only systems that a cloud-based scanner cannot directly access.",
  },
  {
    icon: RefreshCw,
    title: "Keep everything connected",
    description:
      "Your scans run on your machine, while authentication, billing and scan results stay synced to your HackEx workspace.",
  },
];

const downloads = [
  {
    name: "Windows",
    detail: "Windows x64 · .exe",
    href: "https://hackex.dev/dl/HACKEX-1.0.18-setup.exe",
    primary: true,
  },
  {
    name: "macOS Apple Silicon",
    detail: "M-series · .dmg",
    href: "https://hackex.dev/dl/HACKEX-1.0.18-arm64.dmg",
  },
  {
    name: "macOS Intel",
    detail: "Intel x64 · .dmg",
    href: "https://hackex.dev/dl/HACKEX-1.0.18-x64.dmg",
  },
];

export default function DesktopApp() {
  return (
    <section
      id="desktop-app"
      className="relative overflow-hidden bg-hackex-bg px-5 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-hackex-green/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="rounded-full border border-hackex-green/30 bg-hackex-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-hackex-green">
                Desktop app
              </span>
              <span className="text-xs text-hackex-muted">
                Windows & macOS · Beta
              </span>
            </div>

            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Some things are
              <span className="block text-hackex-green">
                beyond the cloud.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-hackex-muted">
              Your local development environment, private servers and
              staging systems aren't always accessible from the internet.
              HackEx Desktop lets you scan them directly from your machine.
            </p>

            {/* Benefits */}
            <div className="mt-10 space-y-7">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hackex-green/20 bg-hackex-green/10 text-hackex-green">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-hackex-muted">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Visual + Downloads */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-hackex-border bg-hackex-panel p-5 shadow-[0_0_70px_rgba(83,224,139,0.06)] sm:p-7"
          >
            {/* App preview */}
            <div className="overflow-hidden rounded-xl border border-hackex-border bg-[#0B0E12]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-hackex-green" />
                </div>
                <span className="text-xs text-hackex-muted">
                  HACKEX DESKTOP
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">
                    Scan environment
                  </p>
                  <span className="flex items-center gap-2 text-xs text-hackex-green">
                    <span className="h-2 w-2 rounded-full bg-hackex-green" />
                    Local access
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    ["localhost:3000", "Development"],
                    ["staging.internal", "Staging"],
                    ["10.0.0.12", "Private network"],
                    ["company-vpn", "VPN network"],
                  ].map(([address, type]) => (
                    <div
                      key={address}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.03] px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <Network
                          size={16}
                          className="shrink-0 text-hackex-green"
                        />
                        <span className="text-xs font-medium text-white sm:text-sm">
                          {address}
                        </span>
                      </div>
                      <span className="text-[10px] text-hackex-muted sm:text-xs">
                        {type}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-hackex-muted">
                  <ShieldCheck size={16} className="text-hackex-green" />
                  Scans run directly on your machine
                </div>
              </div>
            </div>

            {/* Download options */}
            <div className="mt-7">
              <div className="mb-4">
                <h3 className="font-heading text-lg font-bold text-white">
                  Get HackEx Desktop
                </h3>
                <p className="mt-1 text-sm text-hackex-muted">
                  Choose the version for your computer.
                </p>
              </div>

              <div className="grid gap-3">
                {downloads.map((download) => (
                  <a
                    key={download.name}
                    href={download.href}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3.5 transition ${
                      download.primary
                        ? "bg-hackex-green text-hackex-bg hover:bg-hackex-hover"
                        : "border border-hackex-border bg-transparent text-white hover:border-hackex-green hover:bg-hackex-green/5"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">
                        {download.name}
                      </p>
                      <p
                        className={`mt-1 text-xs ${
                          download.primary
                            ? "text-hackex-bg/70"
                            : "text-hackex-muted"
                        }`}
                      >
                        {download.detail}
                      </p>
                    </div>
                    <Download size={18} />
                  </a>
                ))}
              </div>

              <p className="mt-4 text-xs leading-6 text-hackex-muted">
                Beta software. Your operating system may show an installation
                warning because these builds are not yet signed or notarised.
              </p>

              <a
                href="https://hackex.dev/"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-hackex-green transition hover:text-white"
              >
                Visit HackEx <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
