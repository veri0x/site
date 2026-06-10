"use client";

import Link from "next/link";
import { TrustLattice } from "@/components/trust/TrustLattice";
import { TrustEventLog } from "@/components/trust/TrustEventLog";
import { RevealWrapper } from "@/components/shared/RevealWrapper";

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(900px 480px at 78% 18%, rgba(79,110,247,0.10), transparent 60%),
            radial-gradient(600px 400px at 10% 0%, rgba(79,110,247,0.05), transparent 55%)
          `,
        }}
      />
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-50"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(38,38,38,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(38,38,38,0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage:
            "radial-gradient(900px 600px at 70% 25%, #000 0%, transparent 75%)",
          maskImage:
            "radial-gradient(900px 600px at 70% 25%, #000 0%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left: copy */}
          <div>
            <RevealWrapper>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-text-2 border border-[#262626] bg-level-1 rounded-full px-4 py-1.5 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-verified shadow-[0_0_0_3px_rgba(34,197,94,0.18)]" />
                Private beta · law firms &amp; regulated teams
              </div>
            </RevealWrapper>

            <RevealWrapper delay={0.05}>
              <h1 className="text-display text-white mb-6">
                Communication infrastructure for regulated industries.
              </h1>
            </RevealWrapper>

            <RevealWrapper delay={0.1}>
              <p className="text-body-lg text-text font-normal mb-4">
                Every message verified. Every action logged.
                <br />
                Every participant — human or AI — accountable.
              </p>
            </RevealWrapper>

            <RevealWrapper delay={0.15}>
              <p className="text-[15px] text-text-3 max-w-[460px] leading-relaxed mb-8">
                Veri0x is the trust layer that regulated teams have always needed and compliance
                tools have never been.
              </p>
            </RevealWrapper>

            <RevealWrapper delay={0.2}>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/waitlist"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm font-medium bg-veri-accent text-white hover:bg-veri-accent-700 transition-colors"
                >
                  Join the waitlist
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded text-sm text-text-2 hover:text-white border border-[#262626] hover:border-[#333] transition-colors"
                >
                  See how it works →
                </Link>
              </div>
            </RevealWrapper>
          </div>

          {/* Right: Three.js canvas + event log overlay */}
          <RevealWrapper delay={0.1} className="relative h-[400px] lg:h-[440px]">
            <div className="absolute inset-0 rounded-xl overflow-hidden">
              <TrustLattice />
            </div>
            <TrustEventLog
              className="absolute bottom-0 right-0 w-[min(340px,92%)]"
              maxVisible={4}
            />
          </RevealWrapper>
        </div>

        {/* Trust strip */}
        <RevealWrapper delay={0.25}>
          <div className="mt-16 pt-7 border-t border-[#1a1a1a] flex flex-wrap items-center justify-between gap-5">
            <span className="text-text-4 text-sm">
              Built for the industries where communication is evidence.
            </span>
            <div className="flex flex-wrap gap-4 font-mono text-sm text-text-2">
              {["Legal", "Financial Services", "Healthcare", "Government"].map((name, i) => (
                <span key={name} className="flex items-center gap-4">
                  {i > 0 && <span className="text-text-muted">·</span>}
                  {name}
                </span>
              ))}
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
