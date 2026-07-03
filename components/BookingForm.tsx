"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Users, BedDouble, MessageSquareText, CheckCircle2 } from "lucide-react";
import { rooms } from "@/lib/data";

interface FormState {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  room: string;
  requests: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  guests: "2",
  room: rooms[0].slug,
  requests: "",
};

export default function BookingForm({ defaultRoom }: { defaultRoom?: string }) {
  const [form, setForm] = useState<FormState>({
    ...initialState,
    room: defaultRoom ?? initialState.room,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [success, setSuccess] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address";
    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone)) next.phone = "Enter a valid phone number";
    if (!form.checkIn) next.checkIn = "Check-in date is required";
    if (!form.checkOut) next.checkOut = "Check-out date is required";
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      next.checkOut = "Check-out must be after check-in";
    }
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
            Full Name
          </label>
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="input-field"
            placeholder="Your full name"
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
            Email Address
          </label>
          <input
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="input-field"
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
            Phone Number
          </label>
          <input
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="input-field"
            placeholder="+91 98765 43210"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
        </div>
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
            <Users size={13} className="text-accent" /> Guests
          </label>
          <select value={form.guests} onChange={(e) => update("guests", e.target.value)} className="input-field">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} Guest{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
            <CalendarDays size={13} className="text-accent" /> Check-In
          </label>
          <input
            type="date"
            value={form.checkIn}
            onChange={(e) => update("checkIn", e.target.value)}
            className="input-field"
          />
          {errors.checkIn && <p className="mt-1 text-xs text-red-500">{errors.checkIn}</p>}
        </div>
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
            <CalendarDays size={13} className="text-accent" /> Check-Out
          </label>
          <input
            type="date"
            value={form.checkOut}
            onChange={(e) => update("checkOut", e.target.value)}
            className="input-field"
          />
          {errors.checkOut && <p className="mt-1 text-xs text-red-500">{errors.checkOut}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
          <BedDouble size={13} className="text-accent" /> Room Type
        </label>
        <select value={form.room} onChange={(e) => update("room", e.target.value)} className="input-field">
          {rooms.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary/60 dark:text-white/60">
          <MessageSquareText size={13} className="text-accent" /> Special Requests
        </label>
        <textarea
          value={form.requests}
          onChange={(e) => update("requests", e.target.value)}
          rows={4}
          className="input-field resize-none"
          placeholder="Late check-in, room preferences, celebrations, dietary needs..."
        />
      </div>

      <motion.button whileTap={{ scale: 0.97 }} type="submit" className="btn-primary w-full">
        {success ? <CheckCircle2 size={16} /> : <CalendarDays size={16} />}
        {success ? "Booking Request Sent!" : "Confirm Reservation"}
      </motion.button>

      {success && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm text-accent-dark"
        >
          Thank you! Our reservations team will confirm your booking shortly.
        </motion.p>
      )}
    </form>
  );
}
