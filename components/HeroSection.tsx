"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { APP_URL, APP_HOST } from "@/lib/site";
import { RotatingWord } from "./RotatingWord";
import { Phone3D } from "./Phone3D";

const facts = [
  { title: "Room to room", body: "Hostel, lab or library steps. We find you" },
  { title: "Pay your way", body: "UPI, cards and wallets, checked out securely" },
  { title: "Live tracking", body: "Watch it leave the kitchen, then wait by the door" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-16 lg:min-h-[calc(100vh-10rem)] lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-8">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:col-span-7"
        >
          <h1 className="font-display text-[44px] font-semibold leading-[1.04] tracking-[-0.03em] md:text-[72px]">
            Skip the walk.
            <br />
            <span className="text-primary">Not the meal.</span>
          </h1>

          <p className="mt-8 text-xl text-secondary">
            Delivered to your <RotatingWord />
          </p>

          <p className="mt-4 max-w-[36rem] text-lg leading-7 text-secondary">
            Every canteen, café and late-night stall on campus, in one app. You stay in your pyjamas. We do the walking.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={APP_URL}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-medium text-background transition-colors duration-150 hover:bg-primary-hover active:scale-[0.98]"
            >
              <Download size={18} strokeWidth={1.5} />
              Download for Android
            </a>
            <a
              href="#how"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-line-strong px-5 text-base text-foreground transition-colors duration-150 hover:bg-raised"
            >
              How it works
            </a>
          </div>

          <p className="mt-4 text-sm text-muted">Free APK from {APP_HOST}. iPhone version in the works</p>
        </motion.div>

        {/* Phone with the real app screen */}
        <div className="relative h-[480px] sm:h-[560px] lg:col-span-5 lg:h-[640px]">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 aspect-square w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
          />
          <Phone3D />
        </div>
      </div>

      {/* Facts */}
      <div className="mx-auto mt-16 max-w-7xl px-6 lg:mt-8 lg:px-8">
        <div className="grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {facts.map((f, i) => (
            <div key={f.title} className={`py-8 sm:pr-8 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0 sm:pl-8" : ""}`}>
              <p className="text-base font-medium">{f.title}</p>
              <p className="mt-1 text-sm text-secondary">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
