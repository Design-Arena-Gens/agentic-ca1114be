"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";

export const ContactForm = () => {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const message =
      `New inquiry from ${formData.get("name")}, phone: ${formData.get("phone")}.\n` +
      `Message: ${formData.get("message")}`;

    console.info(message);
    form.reset();
    setStatus("success");
    setTimeout(() => setStatus("idle"), 6000);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      onSubmit={handleSubmit}
      className="glass-panel flex flex-col gap-4 rounded-3xl p-8 shadow-elevated"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.45em] text-primary/60">Let&apos;s talk</p>
        <h3 className="mt-3 font-display text-3xl text-primary">Tell us about your ideal property</h3>
        <p className="mt-2 text-sm text-primary/70">
          Our Nairobi team will respond within the hour on business days.
        </p>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium text-primary/90">
        Full name
        <input
          required
          name="name"
          type="text"
          placeholder="Jane Doe"
          className="rounded-2xl border border-primary/10 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-primary/90">
        Phone number
        <input
          required
          name="phone"
          type="tel"
          placeholder="+254 7xx xxx xxx"
          className="rounded-2xl border border-primary/10 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-primary/90">
        Message
        <textarea
          required
          name="message"
          rows={4}
          placeholder="Share what you are looking for or the property you would like to list"
          className="rounded-2xl border border-primary/10 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40"
        />
      </label>

      <button
        type="submit"
        className="mt-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-light"
      >
        Submit inquiry
      </button>

      {status === "success" && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm font-medium text-emerald-600"
        >
          Thank you! Our agents will reach out shortly.
        </motion.p>
      )}
    </motion.form>
  );
};
