import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Database, Cpu } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { CodeBlock } from "@/components/trust/CodeBlock";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { RevealWrapper } from "@/components/shared/RevealWrapper";

export const metadata: Metadata = {
  title: "Veri0x — Communication infrastructure for regulated industries",
  description:
    "Every message verified. Every action logged. Every participant — human or AI — accountable. Veri0x is the trust layer for regulated teams.",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Problem */}
      <section className="py-24 max-w-[1180px] mx-auto px-6">
        <RevealWrapper>
          <span className="section-label">the problem</span>
        </RevealWrapper>
        <RevealWrapper delay={0.05}>
          <h2 className="text-h2 text-white max-w-3xl mb-12">
            Regulated teams run on communication that can't be proven.
          </h2>
        </RevealWrapper>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {PROBLEMS.map(({ title, body }, i) => (
            <RevealWrapper key={title} delay={i * 0.06}>
              <div className="py-6 pr-8 border-t border-[#262626]">
                <h4 className="font-mono text-sm text-white mb-3">{title}</h4>
                <p className="text-body text-text-2">{body}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
        <RevealWrapper delay={0.2}>
          <p className="text-[clamp(1.25rem,2.6vw,1.625rem)] font-medium leading-snug mt-12 text-white">
            When regulators ask what happened,
            <br />
            <span className="text-text-3">"check the email chain" is not an answer.</span>
          </p>
        </RevealWrapper>
      </section>

      {/* Solution */}
      <section className="py-24 border-t border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">the solution</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white max-w-2xl mb-12">
              One system where every action is permanently verifiable.
            </h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SOLUTIONS.map(({ Icon, title, body }, i) => (
              <RevealWrapper key={title} delay={i * 0.06}>
                <div className="bg-level-1 border border-[#1a1a1a] rounded-lg p-6 hover:border-[#262626] transition-colors">
                  <div className="w-10 h-10 rounded bg-level-2 border border-[#262626] flex items-center justify-center text-veri-accent mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-h3 text-white mb-3">{title}</h3>
                  <p className="text-body-sm text-text-3">{body}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* How it works summary */}
      <section className="py-24 border-t border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">how it works</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white max-w-2xl mb-12">
              Compliance as infrastructure. Not a layer bolted on after.
            </h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {STEPS.map(({ num, title, body }, i) => (
              <RevealWrapper key={num} delay={i * 0.07}>
                <div>
                  <div className="w-6 h-6 rounded-full border border-veri-accent flex items-center justify-center font-mono text-xs text-veri-accent mb-5">
                    {num}
                  </div>
                  <h3 className="text-h3 text-white mb-2">{title}</h3>
                  <p className="text-body-sm text-text-3">{body}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper delay={0.25}>
            <div className="mt-10">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm text-text-3 hover:text-white border border-[#262626] hover:border-[#333] transition-colors"
              >
                See the full architecture →
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 border-t border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">built for</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white max-w-3xl mb-12">
              The industries where the audit trail is a legal requirement, not a feature.
            </h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {INDUSTRIES.map(({ name, tag, ticks }, i) => (
              <RevealWrapper key={name} delay={i * 0.06}>
                <div className="bg-level-1 border border-[#1a1a1a] rounded-lg p-6 hover:border-[#262626] transition-colors">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-h3 text-white">{name}</h3>
                    <span className="inline-flex items-center bg-level-2 text-text-3 border border-[#262626] rounded px-2.5 py-1 text-xs font-medium">
                      {tag}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {ticks.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-[15px] text-text-2">
                        <span className="w-3 h-2 border-l border-b border-veri-accent flex-shrink-0 mt-1.5 -rotate-[45deg]" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper delay={0.25}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/for-legal"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm text-text-3 hover:text-white border border-[#262626] hover:border-[#333] transition-colors"
              >
                Built for legal teams →
              </Link>
              <Link
                href="/waitlist"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-text-3 hover:text-white transition-colors"
              >
                Talk to us about your industry →
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Trust layer detail */}
      <section className="py-24 border-t border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <RevealWrapper>
            <span className="section-label">the trust layer</span>
            <h2 className="text-h2 text-white mb-6">
              Not just logged.
              <br />
              Cryptographically proven.
            </h2>
            <div className="flex flex-col gap-4">
              <p className="text-body text-text-2">
                Traditional audit logs can be edited. A database admin can change a record and update
                the timestamp.
              </p>
              <p className="text-body text-text-2">
                Veri0x's trust layer cannot be silently altered. Every event is hashed. Every hash
                chains to the previous one. Any tampering changes every subsequent hash — detectable
                immediately, by anyone.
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

      {/* AI agents */}
      <section className="py-24 border-t border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">AI governance</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white max-w-2xl mb-6">
              AI agents are participants.
              <br />
              Not tools. Participants.
            </h2>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <div className="max-w-[620px] flex flex-col gap-4 mb-8">
              <p className="text-body text-text-2">
                Every AI agent in Veri0x has a cryptographic identity. Every action it takes is
                logged on the trust layer — identically to a human action.
              </p>
              <p className="text-body text-text-2">
                Admins define governance rules. Agents cannot exceed them. Every boundary decision
                is logged. Every escalation is logged.
              </p>
              <p className="text-body font-medium text-text">
                When a regulator asks what the AI did, you have a complete, signed, verifiable
                answer.
              </p>
            </div>
          </RevealWrapper>
          <RevealWrapper delay={0.15}>
            <div className="flex flex-wrap gap-3">
              {AI_POINTS.map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-level-1 border border-[#262626] rounded-full text-sm text-text-2"
                >
                  <span className="w-1 h-1 rounded-full bg-veri-accent" />
                  {p}
                </span>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Deployment */}
      <section className="py-24 border-t border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">deployment</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white mb-12">
              Your infrastructure. Your data. Your control.
            </h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DEPLOY_MODES.map(({ title, body }, i) => (
              <RevealWrapper key={title} delay={i * 0.06}>
                <div className="bg-level-1 border border-[#1a1a1a] rounded-lg p-6 hover:border-[#262626] transition-colors">
                  <h3 className="font-mono font-normal text-white mb-2">{title}</h3>
                  <p className="text-body-sm text-text-3">{body}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper delay={0.2}>
            <p className="text-body text-text-3 max-w-[620px] mt-8">
              Every component is open source and self-hostable. No vendor lock. No forced cloud
              dependency. No data leaving your jurisdiction without your decision.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Waitlist CTA */}
      <section className="py-24 border-t border-[#1a1a1a]" id="waitlist">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <div
              className="relative rounded-2xl border border-[#262626] p-12 overflow-hidden"
              style={{ background: "linear-gradient(180deg, #111111, #0d0d0d)" }}
            >
              <div
                className="absolute top-[-40%] right-[-10%] w-[460px] h-[460px] pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(79,110,247,0.18), transparent 65%)",
                }}
              />
              <div
                className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              >
                <div>
                  <span className="section-label">early access</span>
                  <h2 className="text-h2 text-white max-w-md mb-4">
                    Built for teams that can't afford to get communication wrong.
                  </h2>
                  <p className="text-body text-text-2 max-w-md mb-6">
                    Veri0x is in private beta with a small number of law firms and regulated
                    organisations. Join the waitlist for early access.
                  </p>
                  <p className="text-body-sm text-text-3">
                    No spam. No sales calls unless you want one. Early access customers get direct
                    input into the product roadmap.
                  </p>
                </div>
                <div>
                  <WaitlistForm />
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </>
  );
}

const PROBLEMS = [
  {
    title: "Email chains",
    body: "Scattered across inboxes. Altered after the fact. Impossible to verify in court.",
  },
  {
    title: "Consumer messaging",
    body: "WhatsApp, Slack, Teams — none designed for compliance. All ungoverned.",
  },
  {
    title: "Unaccountable AI",
    body: "Agents act. No audit trail. No identity. No governance. No accountability.",
  },
];

const SOLUTIONS = [
  {
    Icon: Shield,
    title: "Cryptographic identity",
    body: "Every participant — human or AI agent — has a keypair. Every message is signed. No anonymous actions. Ever.",
  },
  {
    Icon: Database,
    title: "Append-only trust layer",
    body: "Every event is hashed, signed, and logged the moment it happens. Nothing can be altered without detection.",
  },
  {
    Icon: Cpu,
    title: "Accountable AI participants",
    body: "Agents operate within admin-defined rules. Every AI action is logged identically to human actions. Regulators can audit both.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Participant joins",
    body: "Every user gets a cryptographic identity on onboarding. No anonymous access. Ever.",
  },
  {
    num: "02",
    title: "Message is sent",
    body: "Content is encrypted. Hash is generated. Event is signed and logged immediately. Tamper-evident from the first character.",
  },
  {
    num: "03",
    title: "Audit happens",
    body: "Any event — any message, any AI action — exportable as a signed, verifiable record on demand.",
  },
];

const INDUSTRIES = [
  {
    name: "Legal",
    tag: "SRA",
    ticks: [
      "Matter-based communication",
      "Client confidentiality",
      "Chain of custody for documents",
      "AI-assisted compliance monitoring",
      "Complete matter audit trail — exportable in minutes",
    ],
  },
  {
    name: "Financial Services",
    tag: "MiFID II",
    ticks: [
      "MiFID II communication records",
      "Regulated advice delivery",
      "Cross-firm verified communication",
      "AI governance for advisory workflows",
    ],
  },
  {
    name: "Healthcare",
    tag: "HIPAA",
    ticks: [
      "Patient pathway coordination",
      "Provider-to-provider audit trail",
      "HIPAA-aligned data handling",
      "Clinical AI accountability",
    ],
  },
  {
    name: "Government",
    tag: "Self-hosted",
    ticks: [
      "Fully self-hostable deployment",
      "Air-gapped infrastructure support",
      "Cross-department verified communication",
      "Complete data sovereignty",
    ],
  },
];

const AI_POINTS = ["Delegated from human", "Governed by rules", "Logged identically to humans"];

const DEPLOY_MODES = [
  { title: "Cloud", body: "Managed by Veri0x. Up in hours." },
  { title: "Hybrid", body: "Data stays on your infra. Proofs shared. Best of both." },
  { title: "On-Premise", body: "Full deployment on your own infrastructure. Air-gap ready." },
];
