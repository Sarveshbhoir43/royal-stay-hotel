"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

interface ContactState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: ContactState = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState<ContactState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactState, string>>>({});
  const [success, setSuccess] = useState(false);

  const update = (key: keyof ContactState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof ContactState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address";
    if (!form.subject.trim()) next.subject = "Please add a subject";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSuccess(true);
    setForm(initialState);
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="luxury-card space-y-6 p-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
            Name
          </label>
          <input value={form.name} onChange={(e) => update("name", e.target.value)} className="input-field" placeholder="Your name" />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
            Email
          </label>
          <input value={form.email} onChange={(e) => update("email", e.target.value)} className="input-field" placeholder="you@example.com" />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
          Subject
        </label>
        <input value={form.subject} onChange={(e) => update("subject", e.target.value)} className="input-field" placeholder="How can we help?" />
        {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
          Message
        </label>
        <textarea
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          rows={5}
          className="input-field resize-none"
          placeholder="Tell us more..."
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      <motion.button whileTap={{ scale: 0.97 }} type="submit" className="btn-primary w-full">
        {success ? <CheckCircle2 size={16} /> : <Send size={16} />}
        {success ? "Message Sent!" : "Send Message"}
      </motion.button>
    </form>
  );
}
