"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useState } from "react";

import { Magnetic } from "@/components/motion/Magnetic";
import { AnimatedButton } from "@/components/ui/animated-button";
import { profile } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sectionHeader } from "@/lib/animation-variants";
import { DURATION, EASE_OUT, IN_VIEW_MARGIN } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

type ContactFormPayload = {
  name: string;
  email: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormPayload, string>>;

function validateContactForm(payload: ContactFormPayload): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();

  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 80) errors.name = "Name must be under 80 characters.";

  if (!email) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";

  if (!message) errors.message = "Message is required.";
  else if (message.length < 20) errors.message = "Message must be at least 20 characters.";
  else if (message.length > 2000) errors.message = "Message must be under 2000 characters.";

  return errors;
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: ContactFormPayload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };
    const validationErrors = validateContactForm(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedback("Please fix the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not send your message. Please try again.");
        return;
      }

      form.reset();
      setStatus("sent");
      setFeedback("Message sent successfully. I will get back to you soon.");
      window.setTimeout(() => {
        setStatus("idle");
        setFeedback("");
      }, 3200);
    } catch {
      setStatus("error");
      setFeedback("Network issue while sending message. Please try again.");
    }
  };

  return (
    <section id="contact" className="section-shell section-shell--contact">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: IN_VIEW_MARGIN }}
          variants={sectionHeader}
          className="mb-12 max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/90">
            Contact
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-white sm:text-4xl">
            Let&apos;s build what&apos;s next
          </h2>
          <p className="mt-4 text-[var(--muted-foreground)]">
            Tell me about the product, the stack, and the outcomes you care about — I&apos;ll
            respond with clarity and momentum.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: IN_VIEW_MARGIN }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-8"
          >
            <p className="text-sm text-[var(--muted-foreground)]">
              Prefer direct lines? Reach out on email or connect on LinkedIn and GitHub.
            </p>
            <div className="space-y-3">
              <Link
                href={`mailto:${profile.email}`}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3",
                  "transition-colors hover:border-cyan-400/35 hover:bg-white/[0.06]",
                )}
              >
                <motion.span
                  className="flex w-full items-center gap-3"
                  whileHover={{ scale: 1.01, x: 2 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/25 to-violet-600/25">
                    <Mail className="h-4 w-4 text-cyan-200" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/45">Email</p>
                    <p className="text-sm font-medium text-white group-hover:text-cyan-100">
                      {profile.email}
                    </p>
                  </div>
                </motion.span>
              </Link>
              <Link
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3",
                  "transition-colors hover:border-violet-400/35 hover:bg-white/[0.06]",
                )}
              >
                <motion.span
                  className="flex w-full items-center gap-3"
                  whileHover={{ scale: 1.01, x: 2 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-fuchsia-600/20">
                    <Linkedin className="h-4 w-4 text-violet-100" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/45">LinkedIn</p>
                    <p className="text-sm font-medium text-white">Profile</p>
                  </div>
                </motion.span>
              </Link>
              <Link
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3",
                  "transition-colors hover:border-white/25 hover:bg-white/[0.06]",
                )}
              >
                <motion.span
                  className="flex w-full items-center gap-3"
                  whileHover={{ scale: 1.01, x: 2 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                    <Github className="h-4 w-4 text-white" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/45">GitHub</p>
                    <p className="text-sm font-medium text-white">Open source & work</p>
                  </div>
                </motion.span>
              </Link>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: IN_VIEW_MARGIN }}
            transition={{ duration: DURATION.slow, ease: EASE_OUT }}
            onSubmit={onSubmit}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-1">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  minLength={2}
                  maxLength={80}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name ? <p className="text-xs text-rose-200/95">{errors.name}</p> : null}
              </div>
              <div className="space-y-2 sm:col-span-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  maxLength={160}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? <p className="text-xs text-rose-200/95">{errors.email}</p> : null}
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Project context, timeline, stack..."
                  required
                  minLength={20}
                  maxLength={2000}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message ? (
                  <p className="text-xs text-rose-200/95">{errors.message}</p>
                ) : (
                  <p className="text-xs text-white/45">Please include at least 20 characters.</p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Magnetic strength={0.26} className="w-full sm:w-auto">
                <AnimatedButton
                  type="submit"
                  size="lg"
                  disabled={status === "sending"}
                  className="w-full rounded-2xl px-8 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {status === "sending" ? "Sending..." : "Send message"}
                </AnimatedButton>
              </Magnetic>
              {status === "sent" ? (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-cyan-200/90"
                >
                  {feedback}
                </motion.p>
              ) : status === "error" ? (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-rose-200/95"
                >
                  {feedback}
                </motion.p>
              ) : (
                <p className="text-xs text-white/40">
                  Your message will be delivered to my inbox via secure SMTP.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
