import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { RevealWrapper } from "@/components/shared/RevealWrapper";

export const metadata: Metadata = {
  title: "For Legal",
  description:
    "The communication infrastructure law firms have always needed. Matter-based. Cryptographically verified. AI-assisted. Audit-ready.",
};

export default function ForLegalPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 border-b border-[#1a1a1a] relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(700px 420px at 70% 15%, rgba(79,110,247,0.07), transparent 60%)",
          }}
        />
        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          <RevealWrapper>
            <span className="section-label">for legal</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h1 className="text-display text-white max-w-3xl mb-5">
              The communication infrastructure law firms have always needed.
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <p className="text-body-lg text-text-2 max-w-xl">
              Matter-based. Cryptographically verified. AI-assisted. Audit-ready.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[820px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">the problem</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white mb-8">
              Legal communication runs on systems that were never designed for legal work.
            </h2>
          </RevealWrapper>
          <div className="flex flex-col gap-4">
            {PROBLEM_PARAS.map((p, i) => (
              <RevealWrapper key={i} delay={i * 0.05}>
                <p className="text-body text-text-2">{p}</p>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper delay={0.2}>
            <p className="text-[18px] font-medium text-text mt-8">
              Most firms cannot. Not completely. Not quickly. Not in a way that holds up to
              scrutiny.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Solution features */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">the solution</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white mb-12">
              Every matter. Every communication. Verified and retrievable.
            </h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES.map(({ title, body }, i) => (
              <RevealWrapper key={title} delay={i * 0.06}>
                <div className="bg-level-1 border border-[#1a1a1a] rounded-lg p-6 hover:border-[#262626] transition-colors">
                  <h3 className="text-h3 text-white mb-3">{title}</h3>
                  <p className="text-body-sm text-text-3">{body}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* SRA alignment */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <RevealWrapper>
            <span className="section-label">SRA alignment</span>
            <h2 className="text-h2 text-white mb-6">
              Built around how law firms are regulated.
            </h2>
            <div className="flex flex-col gap-4">
              <p className="text-body text-text-2">
                SRA Principle 2 requires acting with integrity. SRA Principle 4 requires acting with
                honesty. The Code of Conduct requires proper records of advice.
              </p>
              <p className="text-body text-text-2">
                Veri0x does not bolt compliance onto communication. It makes compliance the natural
                output of communication.
              </p>
              <p className="text-body font-medium text-text">
                When your team uses Veri0x, the SRA record is being built automatically — not
                reconstructed after the fact when someone asks for it.
              </p>
            </div>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <div className="bg-level-1 border border-[#262626] rounded-lg p-6">
              <h4 className="font-mono text-sm text-text-3 mb-5">SRA compliance checklist</h4>
              <ul className="flex flex-col gap-3">
                {SRA_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-body-sm text-text-2">
                    <Check size={16} className="text-veri-accent flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-[1180px] mx-auto px-6 text-center">
          <RevealWrapper>
            <h2 className="text-h2 text-white mb-4">
              Veri0x is in private beta with a small number of law firms.
            </h2>
            <p className="text-body text-text-3 max-w-xl mx-auto mb-8">
              Early access firms get direct input into the product roadmap and priority onboarding
              support.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-medium bg-veri-accent text-white hover:bg-veri-accent-700 transition-colors"
              >
                Request a demo →
              </Link>
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm text-text-3 hover:text-white border border-[#262626] hover:border-[#333] transition-colors"
              >
                Join the waitlist
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </div>
  );
}

const PROBLEM_PARAS = [
  "Email chains spread across inboxes. WhatsApp threads that can't be produced in discovery. Documents shared on Dropbox with no access log. AI tools used for research with no record of what they did.",
  "When a matter goes to litigation, when a regulator makes a request, when a client disputes advice — the question is always the same:",
  "Can you prove what happened?",
];

const FEATURES = [
  {
    title: "Matter-based threads",
    body: "Communication is organised by matter from the moment it starts. No inbox archaeology. Every relevant message in one place, linked to the matter it belongs to.",
  },
  {
    title: "Client portal — verified",
    body: "Clients access their matter threads through a governed interface. No consumer apps. No email for sensitive communications. Every client interaction on the trust layer.",
  },
  {
    title: "AI compliance monitor",
    body: "An AI agent watches your matter threads. Flags when privileged information appears in the wrong place. Summarises threads on request. Every AI action — logged.",
  },
  {
    title: "Audit export for discovery",
    body: "A complete, cryptographically signed record of all matter communication — exportable in minutes. Chain of custody intact. Admissible. Verifiable. Yours.",
  },
];

const SRA_CHECKLIST = [
  "Principle 2 — Acting with integrity",
  "Principle 4 — Acting with honesty",
  "Code of Conduct — Proper records of advice",
  "Matter-based communication isolation",
  "Client confidentiality by design",
  "Chain of custody for documents",
  "Complete matter audit trail on demand",
];
