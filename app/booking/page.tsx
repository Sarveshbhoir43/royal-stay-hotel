import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, BadgeCheck, Clock3 } from "lucide-react";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description: "Reserve your luxury stay at Royal Stay Hotel. Fast, secure booking with instant confirmation.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <section className="relative flex h-[40vh] min-h-[300px] items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1600&auto=format&fit=crop"
          alt="Book your stay at Royal Stay Hotel"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 text-center text-white">
          <p className="eyebrow">Reservations</p>
          <h1 className="heading-xl mt-3">Book Your Stay</h1>
        </div>
      </section>

      <section className="section-padding container-xl grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="heading-md">Reserve With Confidence</h2>
          <p className="mt-4 text-primary/60 dark:text-white/60">
            Book directly with us for the best available rate, complimentary upgrades when available, and
            flexible cancellation.
          </p>

          <ul className="mt-8 space-y-5">
            <li className="flex gap-4">
              <ShieldCheck className="shrink-0 text-accent" size={22} />
              <div>
                <p className="text-sm font-semibold">Best Rate Guarantee</p>
                <p className="text-sm text-primary/60 dark:text-white/60">
                  Find it cheaper elsewhere and we&apos;ll match it.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <BadgeCheck className="shrink-0 text-accent" size={22} />
              <div>
                <p className="text-sm font-semibold">Instant Confirmation</p>
                <p className="text-sm text-primary/60 dark:text-white/60">
                  Receive your booking confirmation within minutes.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock3 className="shrink-0 text-accent" size={22} />
              <div>
                <p className="text-sm font-semibold">Free Cancellation</p>
                <p className="text-sm text-primary/60 dark:text-white/60">
                  Cancel up to 48 hours before check-in at no charge.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <BookingForm defaultRoom={params.room} />
      </section>
    </>
  );
}
