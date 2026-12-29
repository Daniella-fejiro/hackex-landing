
import Link from "next/link";

const footerLinks = {
  Platform: [
    { label: "Services", href: "https://hackex.dev/services" },
    { label: "About", href: "https://hackex.dev/about" },
    { label: "Pricing", href: "https://hackex.dev/pricing" },
    { label: "Free Scan", href: "https://hackex.dev/check" },
  ],
  Legal: [
    { label: "Terms of Service", href: "https://hackex.dev/legal/terms" },
    { label: "Privacy Policy", href: "https://hackex.dev/legal/privacy" },
    { label: "Responsible Disclosure", href: "https://hackex.dev/legal/disclosure" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-hackex-green px-5 pb-8 pt-16 text-hackex-bg">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-black/15 pb-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.2fr]">

          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="font-heading text-3xl font-bold tracking-tight">
              HACK<span className="text-white">EX</span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-black/70">
              Security made easy. Check suspicious links, uncover vulnerabilities
              and protect your digital infrastructure with HackEx.
            </p>

            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-black/60">
              Watch. Detect. Protect.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="mb-5 text-sm font-bold">Platform</h3>
            <ul className="space-y-3">
              {footerLinks.Platform.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-black/70 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-5 text-sm font-bold">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.Legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-black/70 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-bold">Get in touch</h3>
            <p className="text-sm leading-7 text-black/70">
              Have questions or need help securing your business?
            </p>
            <a
              href="https://hackex.dev"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold transition hover:text-white"
            >
              Contact HackEx <span>↗</span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 pt-6 text-xs text-black/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} MIST CREATIONS LIMITED. All rights reserved.
          </p>
          <p>A MIST CREATIONS LIMITED product.</p>
        </div>
      </div>
    </footer>
  );
}
