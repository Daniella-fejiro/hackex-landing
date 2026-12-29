
const features = [
  "Check links before you click",
  "Detect phishing attempts",
  "Scan websites for security risks",
  "Protect your applications",
  "Identify potential vulnerabilities",
  "Keep your digital assets safer",
];

export default function Marquee() {
  return (
    <section className="marquee overflow-hidden border-y border-hackex-border bg-hackex-panel py-5">
      <p className="sr-only">
        {features.join(". ")}
      </p>

      <div
        aria-hidden="true"
        className="marquee-track flex w-max"
      >
        {[...features, ...features].map((feature, index) => (
          <span
            key={index}
            className="flex items-center gap-10 px-6 text-sm font-medium uppercase tracking-wider text-hackex-muted sm:text-base"
          >
            {feature}
            <span className="text-hackex-green">✳</span>
          </span>
        ))}
      </div>
    </section>
  );
}
