import Link from "next/link";

const PRODUCT_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/security", label: "Security" },
  { href: "/for-legal", label: "For Legal" },
  { href: "/waitlist", label: "Platform" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/about", label: "Blog" },
  { href: "mailto:hello@veri0x.com", label: "Contact" },
];

const LEGAL_LINKS = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
  { href: "/security", label: "Security Policy" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] mt-24">
      <div className="max-w-[1180px] mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
          <div className="md:col-span-1">
            <Link href="/" className="font-mono text-[22px] tracking-tight text-white inline-block mb-4">
              Veri0x
            </Link>
            <p className="text-text-3 text-sm max-w-[260px] leading-relaxed">
              The communication infrastructure for regulated industries.
            </p>
            <Link href="/" className="font-mono text-text-2 text-sm mt-4 inline-block hover:text-white transition-colors">
              veri0x.com
            </Link>
          </div>

          <FooterCol title="Product" links={PRODUCT_LINKS} />
          <FooterCol title="Company" links={COMPANY_LINKS} />
          <FooterCol title="Legal" links={LEGAL_LINKS} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#1a1a1a]">
          <p className="text-text-4 text-sm">
            © 2025 Veri0x Ltd. All rights reserved.{" "}
            <span className="text-text-3">Built in London.</span>
          </p>
          <div className="flex items-center gap-2">
            <SocialLink href="#" icon={<GithubIcon />} label="GitHub" />
            <SocialLink href="#" icon={<LinkedinIcon />} label="LinkedIn" />
            <SocialLink href="#" icon={<XIcon />} label="X" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h5 className="font-mono text-xs uppercase tracking-[0.06em] text-text-4 mb-4">{title}</h5>
      <div className="flex flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-text-3 text-sm py-1 hover:text-white transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-9 h-9 border border-[#262626] rounded flex items-center justify-center text-text-3 hover:text-white hover:border-[#333] transition-colors"
    >
      {icon}
    </a>
  );
}

function GithubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34v-7.2H5.96v7.2h2.38zM7.15 10.1a1.38 1.38 0 1 0 0-2.76 1.38 1.38 0 0 0 0 2.76zm11.19 8.24v-3.95c0-2.11-.45-3.74-2.92-3.74-1.19 0-1.99.65-2.31 1.27h-.04v-1.08H10.8v7.2h2.38v-3.56c0-.94.18-1.85 1.34-1.85 1.15 0 1.16 1.07 1.16 1.91v3.5h2.38z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23zm-1.16 17.52h1.84L7.01 4.13H5.04l12.04 15.64z" />
    </svg>
  );
}
