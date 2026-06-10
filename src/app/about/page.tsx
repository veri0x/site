import type { Metadata } from "next";
import Link from "next/link";
import { RevealWrapper } from "@/components/shared/RevealWrapper";

export const metadata: Metadata = {
  title: "About",
  description:
    "Built by engineers who got tired of building compliance as an afterthought. The mission, the team, and what we believe.",
};

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 relative overflow-hidden border-b border-[#1a1a1a]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(600px 400px at 60% 30%, rgba(79,110,247,0.06), transparent 60%)",
          }}
        />
        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          <RevealWrapper>
            <span className="section-label">about</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h1 className="text-display text-white max-w-3xl">
              Built by engineers who got tired of building compliance as an afterthought.
            </h1>
          </RevealWrapper>
        </div>
      </section>

      {/* Origin */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[820px] mx-auto px-6 flex flex-col gap-5">
          <RevealWrapper>
            <p className="text-body-lg text-text">Veri0x was built from a simple observation:</p>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <p className="text-body text-text-2">
              The tools regulated professionals use every day — email, consumer messaging, generic
              document sharing — were never designed for environments where communication is
              evidence.
            </p>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <p className="text-body text-text-2">
              Every audit, every regulatory request, every dispute involves the same painful
              reconstruction: searching archives, finding gaps, hoping nothing was deleted.
            </p>
          </RevealWrapper>
          <RevealWrapper delay={0.15}>
            <p className="text-[18px] font-medium text-text leading-relaxed">
              We built the system where the audit trail is the communication. Not a separate layer.
              Not an afterthought. The same event, recorded once, verifiable forever.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <div
              className="relative rounded-2xl border border-[#262626] p-12 overflow-hidden"
              style={{
                background: "linear-gradient(180deg, #111111, #0d0d0d)",
              }}
            >
              <div
                className="absolute bottom-[-50%] left-[-10%] w-[420px] h-[420px] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(79,110,247,0.18), transparent 65%)",
                }}
              />
              <span className="section-label relative z-10">our mission</span>
              <p
                className="relative z-10 font-medium leading-snug text-white"
                style={{ fontSize: "clamp(1.5rem, 3.4vw, 2.125rem)", letterSpacing: "-0.02em" }}
              >
                To make verified, accountable communication the default for every regulated team —
                not a compliance overhead, but an infrastructure they build on.
              </p>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">the team</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white mb-12">The team</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[760px]">
            <RevealWrapper>
              <div className="bg-level-1 border border-[#1a1a1a] rounded-lg p-5 flex gap-5 items-start">
                <div
                  className="flex-shrink-0 w-[88px] h-[88px] rounded border border-[#262626] flex items-center justify-center font-mono text-xl text-text-4"
                  style={{
                    background:
                      "repeating-linear-gradient(135deg, #161616, #161616 6px, #121212 6px, #121212 12px)",
                  }}
                >
                  AK
                </div>
                <div>
                  <h3 className="text-h3 text-white">Ali Karim</h3>
                  <span className="font-mono text-xs text-veri-accent">Founder &amp; CEO</span>
                  <p className="text-body-sm text-text-3 mt-3">
                    Software engineer and distributed systems specialist. Background in fintech
                    infrastructure where auditability is the product.
                  </p>
                </div>
              </div>
            </RevealWrapper>
            <RevealWrapper delay={0.05}>
              <div className="bg-level-1 border border-dashed border-[#262626] rounded-lg p-5 flex gap-5 items-start">
                <div className="flex-shrink-0 w-[88px] h-[88px] rounded border border-dashed border-[#262626] bg-level-2 flex items-center justify-center text-text-muted text-2xl font-mono">
                  +
                </div>
                <div>
                  <h3 className="text-h3" style={{ color: "#666" }}>
                    Joining soon
                  </h3>
                  <span className="font-mono text-xs text-text-muted">Open roles</span>
                  <p className="text-body-sm text-text-3 mt-3">
                    We're hiring engineers who care about getting the foundations right.{" "}
                    <a href="mailto:hello@veri0x.com" className="text-veri-accent hover:underline">
                      hello@veri0x.com
                    </a>
                  </p>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 border-b border-[#1a1a1a]">
        <div className="max-w-[1180px] mx-auto px-6">
          <RevealWrapper>
            <span className="section-label">what we believe</span>
          </RevealWrapper>
          <RevealWrapper delay={0.05}>
            <h2 className="text-h2 text-white mb-12">What we believe</h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
            {VALUES.map(({ num, text }, i) => (
              <RevealWrapper key={num} delay={i * 0.05}>
                <div className="flex gap-5 items-start py-6 border-t border-[#1a1a1a]">
                  <span className="font-mono text-sm text-veri-accent flex-shrink-0 pt-1">
                    {num}
                  </span>
                  <p className="text-[clamp(1.125rem,2.2vw,1.3125rem)] font-medium text-text leading-snug">
                    {text}
                  </p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20">
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          <RevealWrapper>
            <h2 className="text-h2 text-white">Built in London.</h2>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <div className="bg-level-1 border border-[#262626] rounded-lg overflow-hidden font-mono text-sm mb-8">
              {LOC_ROWS.map(({ k, v, accent }) => (
                <div
                  key={k}
                  className="grid border-b border-[#1a1a1a] last:border-0 px-5 py-3.5 text-text-2"
                  style={{ gridTemplateColumns: "110px 1fr" }}
                >
                  <span className="text-text-4">{k}</span>
                  <span className={accent ? "text-veri-accent" : ""}>{v}</span>
                </div>
              ))}
            </div>
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-medium bg-veri-accent text-white hover:bg-veri-accent-700 transition-colors"
            >
              Join the waitlist →
            </Link>
          </RevealWrapper>
        </div>
      </section>
    </div>
  );
}

const VALUES = [
  { num: "01", text: "Infrastructure should be trustworthy by design, not by promise." },
  { num: "02", text: "Open source is not a marketing position. It is how you prove you mean it." },
  { num: "03", text: "Compliance should be automatic. If it requires effort, it will fail." },
  { num: "04", text: "AI without accountability is not a tool. It is a liability." },
];

const LOC_ROWS = [
  { k: "entity", v: "Veri0x Ltd.", accent: false },
  { k: "location", v: "London, United Kingdom", accent: false },
  { k: "web", v: "veri0x.com", accent: true },
  { k: "contact", v: "hello@veri0x.com", accent: true },
];
