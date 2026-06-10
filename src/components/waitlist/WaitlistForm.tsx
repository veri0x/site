"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { waitlistSchema } from "@/lib/waitlistSchema";
import type { WaitlistFormValues } from "@/lib/waitlistSchema";

export function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
  });

  function onSubmit(_values: WaitlistFormValues) {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setSubmitted(true);
        resolve();
      }, 600);
    });
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-verified-bg border border-verified-bd flex items-center justify-center text-verified">
            <CheckCircle size={26} />
          </div>
          <h3 className="text-h3 text-white">You're on the list.</h3>
          <p className="text-body-sm text-text-3">
            We review submissions within 48 hours. If there's a fit, we'll be in touch — no sales
            deck, just a real conversation.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          <Field label="Work email" error={errors.email?.message}>
            <input
              {...register("email")}
              type="email"
              placeholder="you@firm.com"
              className={fieldClass(!!errors.email)}
            />
          </Field>

          <Field label="Organisation" error={errors.org?.message}>
            <input
              {...register("org")}
              type="text"
              placeholder="Your organisation"
              className={fieldClass(!!errors.org)}
            />
          </Field>

          <Field label="Industry" error={errors.industry?.message}>
            <select {...register("industry")} className={fieldClass(!!errors.industry)}>
              <option value="">Select…</option>
              <option value="legal">Legal</option>
              <option value="financial-services">Financial Services</option>
              <option value="healthcare">Healthcare</option>
              <option value="government">Government</option>
              <option value="other">Other regulated industry</option>
            </select>
          </Field>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center items-center gap-2 px-5 py-3 rounded text-sm font-medium bg-veri-accent text-white hover:bg-veri-accent-700 disabled:opacity-60 transition-colors"
          >
            {isSubmitting ? "Submitting…" : "Join waitlist →"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function fieldClass(hasError: boolean) {
  return [
    "w-full px-4 py-3 rounded bg-level-2 border text-sm text-white placeholder:text-text-muted",
    "focus:outline-none focus:border-veri-accent focus:ring-1 focus:ring-veri-accent/30 transition-colors",
    hasError ? "border-error" : "border-[#262626]",
  ].join(" ");
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-text-2">{label}</label>
      {children}
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
}
