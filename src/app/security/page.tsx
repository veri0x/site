import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/trust/CodeBlock";
import { RevealWrapper } from "@/components/shared/RevealWrapper";

export const metadata: Metadata = {
  title: "Security",
  description:
    "Security is not a feature. It is the product. Every architectural decision in Veri0x was made with the assumption that the audit trail is evidence.",
};

export default function SecurityPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 border-b border-[#1a1a1a] relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(700px 400px at 65% 20%, rgba(79,110,247,0.07), transparent 60%)",
          }}
        />
        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          <RevealWrapper>
            <span className="section-label">security</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h1 className="text-display text-white max-w-3xl mb-5">
              Security is not a feature. It is the product.
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <p className="text-body-lg text-text-2 max-w-xl">
              Every architectural decision in Veri0x was made with the assumption that the audit
              trail is evidence.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Cryptographic primitives */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">cryptography</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white mb-12">Cryptographic primitives</h2>
          </RevealWrapper>
          <div className="flex flex-col gap-0">
            {CRYPTO_ROWS.map(({ title, desc }, i) => (
              <RevealWrapper key={title} delay={i * 0.04}>
                <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 py-6 border-t border-[#1a1a1a]">
                  <h4 className="font-mono text-sm text-text-2">{title}</h4>
                  <p className="text-body-sm text-text-3">{desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Event chain visual */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <RevealWrapper>
            <span className="section-label">the trust layer</span>
            <h2 className="text-h2 text-white mb-6">Every event, permanently chained.</h2>
            <div className="flex flex-col gap-4">
              <p className="text-body text-text-2">
                Traditional audit logs can be edited. A database admin can change a record and
                update the timestamp.
              </p>
              <p className="text-body text-text-2">
                Veri0x's trust layer cannot be silently altered. Every event is hashed. Every hash
                chains to the previous one. Any tampering changes every subsequent hash —
                detectable immediately, by anyone.
              </p>
              <p className="text-body font-medium text-text">
                This is not a compliance feature. This is the architecture.
              </p>
            </div>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <CodeBlock />
          </RevealWrapper>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">infrastructure</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white mb-12">No vendor lock. No forced dependencies.</h2>
          </RevealWrapper>
          <div className="flex flex-col gap-0">
            {INFRA_ROWS.map(({ title, desc }, i) => (
              <RevealWrapper key={title} delay={i * 0.04}>
                <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 py-6 border-t border-[#1a1a1a]">
                  <h4 className="font-mono text-sm text-text-2">{title}</h4>
                  <p className="text-body-sm text-text-3">{desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">compliance</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white mb-12">
              Designed for regulatory requirements.
            </h2>
          </RevealWrapper>
          <div className="flex flex-col gap-0">
            {COMPLIANCE_ROWS.map(({ title, desc }, i) => (
              <RevealWrapper key={title} delay={i * 0.04}>
                <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 py-6 border-t border-[#1a1a1a]">
                  <h4 className="font-mono text-sm text-text-2">{title}</h4>
                  <p className="text-body-sm text-text-3">{desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Self-hosting CTA */}
      <section className="py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <div className="relative rounded-2xl border border-[#262626] p-12 overflow-hidden"
              style={{ background: "linear-gradient(180deg, #111111, #0d0d0d)" }}>
              <div className="absolute top-[-40%] right-[-10%] w-[460px] h-[460px] pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(79,110,247,0.14), transparent 65%)" }} />
              <div className="relative z-10 max-w-2xl">
                <span className="section-label">self-hosting</span>
                <h2 className="text-h2 text-white mb-6">Run it yourself. We mean it.</h2>
                <p className="text-body text-text-2 mb-3">
                  Every component of Veri0x is open source and self-hostable. Not "open source with
                  a paid enterprise edition."
                </p>
                <p className="text-body text-text-2 mb-8">
                  All of it. On your infrastructure. In your jurisdiction. With your team in control
                  of every data access decision.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/waitlist"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-medium bg-veri-accent text-white hover:bg-veri-accent-700 transition-colors">
                    Join the waitlist →
                  </Link>
                  <a href="mailto:hello@veri0x.com"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm text-text-3 hover:text-white border border-[#262626] hover:border-[#333] transition-colors">
                    Talk to our team
                  </a>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </div>
  );
}

const CRYPTO_ROWS = [
  {
    title: "Ed25519 keypairs",
    desc: "Every participant identity. Fast, secure, industry standard. No anonymous actions.",
  },
  {
    title: "SHA-256 hashing",
    desc: "Every message content. Every event. Collision-resistant. Tamper-evident from creation.",
  },
  {
    title: "Append-only log",
    desc: "Every event chains to the previous. Tampering changes every subsequent hash. Detectable immediately.",
  },
  {
    title: "mTLS everywhere",
    desc: "Internal service-to-service communication uses mutual TLS. No plain internal traffic.",
  },
  {
    title: "End-to-end encryption",
    desc: "Message content encrypted at rest and in transit. Not even Veri0x can read your messages.",
  },
];

const INFRA_ROWS = [
  {
    title: "Go backend",
    desc: "Single binary. No runtime dependency. Compiles natively for Linux, Mac, Windows.",
  },
  {
    title: "PostgreSQL",
    desc: "Open source. Self-hostable anywhere. Row-level security for org data isolation.",
  },
  {
    title: "MinIO",
    desc: "S3-compatible object storage. Fully self-hostable. No AWS dependency.",
  },
  {
    title: "HashiCorp Vault",
    desc: "All secrets, API keys, and signing keys managed in Vault. Key rotation without downtime.",
  },
  {
    title: "Kubernetes",
    desc: "Container orchestration. Scales horizontally. Deploy anywhere Kubernetes runs.",
  },
];

const COMPLIANCE_ROWS = [
  {
    title: "FCA",
    desc: "5-year communication retention enforced. Complete record for supervision requests.",
  },
  {
    title: "HIPAA",
    desc: "6-year retention. Data handling aligned with covered entity requirements.",
  },
  {
    title: "UK GDPR",
    desc: "Data sovereignty. On-premise deployment available. Right to erasure compatible with retention enforcement.",
  },
  {
    title: "EU AI Act",
    desc: "Full agent audit trail. Human oversight mechanisms. Governance rule transparency.",
  },
  {
    title: "Legal Professional Rules",
    desc: "Matter-based communication isolation. Client confidentiality by design. Chain of custody for documents.",
  },
];
