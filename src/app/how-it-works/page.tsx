import type { Metadata } from "next";
import Link from "next/link";
import { TrustEventLog } from "@/components/trust/TrustEventLog";
import { CodeBlock } from "@/components/trust/CodeBlock";
import { RevealWrapper } from "@/components/shared/RevealWrapper";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "The trust layer explained. Veri0x is communication infrastructure with compliance built in, not bolted on after.",
};

export default function HowItWorksPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 border-b border-[#1a1a1a] relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(700px 420px at 72% 18%, rgba(79,110,247,0.07), transparent 60%)",
          }}
        />
        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          <RevealWrapper>
            <span className="section-label">how it works</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h1 className="text-display text-white max-w-3xl mb-5">The trust layer explained.</h1>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <p className="text-body-lg text-text-2 max-w-xl">
              Veri0x is not a messaging app with compliance features. It is communication
              infrastructure with compliance built in. The distinction matters more than it sounds.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Identity */}
      <Section
        label="identity"
        title="Every participant starts with a cryptographic identity."
        copy={[
          "When an organisation joins Veri0x, every user — employee, client, or AI agent — receives an Ed25519 keypair.",
          "This keypair is the foundation of everything. It is how messages are signed. It is how events are attributed. It is how audit trails are verified.",
          "There are no anonymous participants in Veri0x. Every action is traceable to a verified identity — not a username and password, but a cryptographic proof.",
        ]}
        visual={null}
      />

      {/* Messaging */}
      <Section
        label="messaging"
        title="Every message is a trust event."
        copy={[
          "When a message is sent, three things happen simultaneously:",
          "1. The content is encrypted end-to-end.",
          "2. A SHA-256 hash of the content is generated.",
          "3. A signed event is written to the trust layer — recording who sent it, when, to which thread, and the hash of what was sent.",
          "These are not separate operations. They happen in the same transaction. There is no gap between the communication event and the compliance record.",
        ]}
        visual={
          <div className="relative">
            <TrustEventLog maxVisible={4} />
          </div>
        }
        reverse
      />

      {/* Cross-org */}
      <Section
        label="cross-organisation"
        title="Verified communication across organisational boundaries."
        copy={[
          "Regulated professionals do not only communicate internally. Solicitors communicate with clients and opposing counsel. Financial advisors communicate with custodians.",
          "Veri0x handles cross-organisation threads with the same trust guarantees as internal communication.",
          "Each organisation's trust log records the shared conversation independently. Neither party controls the other's records. Both sides have an independent, tamper-evident record of the same conversation.",
        ]}
        visual={null}
      />

      {/* AI agents */}
      <Section
        label="AI governance"
        title="AI agents as governed participants."
        copy={[
          "AI agents in Veri0x are not integrations. They are participants — with cryptographic identities, defined governance scopes, and audit trails.",
          "An agent is provisioned by an admin. Its governance rules define what it can and cannot do. Its actions are signed with its keypair. Its events appear on the trust layer alongside human events.",
          "When an agent exceeds its governance boundary, the action is rejected — and the rejection is logged. Nothing an agent does is invisible. Nothing an agent does is unattributable.",
        ]}
        visual={null}
        reverse
      />

      {/* Audit export */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <RevealWrapper>
            <span className="section-label">audit export</span>
            <h2 className="text-h2 text-white mb-6">
              From question to verified answer in minutes, not days.
            </h2>
            <div className="flex flex-col gap-4 mb-8">
              <p className="text-body text-text-2">
                A regulator asks for all communication on a matter between two dates.
              </p>
              <p className="text-body text-text-2">
                In a traditional system: search email archives, reconstruct threads, pray nothing is
                missing.
              </p>
              <p className="text-body font-medium text-text">
                In Veri0x: filter by matter, select date range, export. The output is a signed PDF
                and raw JSON — each event cryptographically verifiable against the trust layer.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/security"
                className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm text-text-3 hover:text-white border border-[#262626] hover:border-[#333] transition-colors"
              >
                See the security architecture →
              </Link>
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-medium bg-veri-accent text-white hover:bg-veri-accent-700 transition-colors"
              >
                Join the waitlist →
              </Link>
            </div>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <CodeBlock />
          </RevealWrapper>
        </div>
      </section>
    </div>
  );
}

function Section({
  label,
  title,
  copy,
  visual,
  reverse = false,
}: {
  label: string;
  title: string;
  copy: string[];
  visual: React.ReactNode | null;
  reverse?: boolean;
}) {
  const textCol = (
    <RevealWrapper>
      <span className="section-label">{label}</span>
      <h2 className="text-h2 text-white mb-6">{title}</h2>
      <div className="flex flex-col gap-4">
        {copy.map((p, i) => (
          <p key={i} className="text-body text-text-2">
            {p}
          </p>
        ))}
      </div>
    </RevealWrapper>
  );

  const visualCol = visual ? (
    <RevealWrapper delay={0.1}>{visual}</RevealWrapper>
  ) : null;

  return (
    <section className="py-20 border-b border-[#1a1a1a]">
      <div
        className={`max-w-[1180px] mx-auto px-6 ${
          visual ? "grid grid-cols-1 md:grid-cols-2 gap-14 items-center" : "max-w-[820px]"
        } ${reverse ? "md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1" : ""}`}
      >
        {textCol}
        {visualCol}
      </div>
    </section>
  );
}
