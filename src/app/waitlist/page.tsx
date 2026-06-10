import type { Metadata } from "next";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";

export const metadata: Metadata = {
  title: "Waitlist",
  description:
    "Join the Veri0x private beta. Built for law firms and regulated organisations that can't afford to get communication wrong.",
};

export default function WaitlistPage() {
  return (
    <div className="pt-24 pb-24">
      {/* Hero */}
      <section className="max-w-[1180px] mx-auto px-6 py-16">
        <span className="section-label">early access</span>
        <h1 className="text-h1 text-white max-w-2xl mb-4">Early access to Veri0x.</h1>
        <p className="text-body-lg text-text-2 max-w-xl">
          We are working with a small number of law firms and regulated organisations in private
          beta. If your team communicates in environments where the record matters, we want to talk.
        </p>
      </section>

      {/* Form + What Happens Next */}
      <section className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-level-1 border border-[#262626] rounded-xl p-8">
            <WaitlistForm />
          </div>

          {/* What happens next */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-h2 text-white mb-2">What happens next</h2>
              <p className="text-body text-text-3">
                No spam. No sales calls unless you want one.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {STEPS.map(({ num, title, body }) => (
                <div key={num} className="flex gap-5">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full border border-veri-accent flex items-center justify-center font-mono text-xs text-veri-accent">
                    {num}
                  </div>
                  <div>
                    <h4 className="text-h3 text-white mb-1">{title}</h4>
                    <p className="text-body-sm text-text-3">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const STEPS = [
  {
    num: "01",
    title: "We review your submission",
    body: "Within 48 hours of your application, we review your submission.",
  },
  {
    num: "02",
    title: "A real conversation",
    body: "If there's a fit, we schedule a 30-minute conversation — no sales deck, just a real discussion about your compliance challenges.",
  },
  {
    num: "03",
    title: "Onboarding with support",
    body: "If Veri0x is right for your team, we onboard you with direct support from our founding team.",
  },
];
