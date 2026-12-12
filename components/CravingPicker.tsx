"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, CloudRain, Dumbbell, Moon, Users, Wallet, type LucideIcon } from "lucide-react";
import { APP_URL } from "@/lib/site";

const moods: { id: string; label: string; icon: LucideIcon; order: string; line: string }[] = [
  { id: "exam", label: "Exam tomorrow", icon: BookOpen, order: "Two masala chai and bun maska", line: "Caffeine first. Panic second." },
  { id: "late", label: "2 AM hunger", icon: Moon, order: "Midnight maggi, extra cheese", line: "The kitchen is still up. So are you." },
  { id: "broke", label: "Broke till Friday", icon: Wallet, order: "Samosa and cutting chai", line: "Big flavour, small damage." },
  { id: "gym", label: "Just hit the gym", icon: Dumbbell, order: "Paneer roll and a cold coffee", line: "Protein, basically." },
  { id: "rain", label: "It's pouring", icon: CloudRain, order: "Hot pakoras and adrak chai", line: "Nobody is walking in this, except your rider." },
  { id: "group", label: "Group study", icon: Users, order: "Rolls for the whole floor", line: "Split it on UPI. Argue about it later." },
];

export function CravingPicker() {
  const [active, setActive] = useState(moods[1].id);
  const mood = moods.find((m) => m.id === active)!;

  return (
    <section id="mood" className="scroll-mt-16 border-y border-line bg-surface px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm text-muted">Craving picker</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-5xl">
            What&apos;s the mood?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-7 text-secondary">
            Can&apos;t decide what to eat? Tell us how today is going and we will suggest something.
          </p>

          <div className="mt-10 flex flex-wrap gap-2" role="radiogroup" aria-label="Pick your mood">
            {moods.map((m) => {
              const on = m.id === active;
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setActive(m.id)}
                  className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm transition-colors duration-150 ${
                    on
                      ? "border-primary bg-raised text-foreground"
                      : "border-line-strong text-secondary hover:bg-raised hover:text-foreground"
                  }`}
                >
                  <Icon size={16} strokeWidth={1.5} className={on ? "text-primary" : "text-muted"} />
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Suggestion */}
        <div className="relative min-h-[360px] rounded-2xl border border-line bg-background p-8 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={mood.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full min-h-[296px] flex-col"
            >
              <p className="flex items-center gap-2 text-sm text-muted">
                <mood.icon size={16} strokeWidth={1.5} />
                Zappit suggests
              </p>

              <div className="mt-auto">
                <p className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] md:text-4xl">{mood.order}</p>
                <p className="mt-3 text-lg text-secondary">{mood.line}</p>
                <a
                  href={APP_URL}
                  className="mt-8 inline-flex h-11 items-center rounded-lg bg-primary px-5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary-hover active:scale-[0.98]"
                >
                  Order on Zappit
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
