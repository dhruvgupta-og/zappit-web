import { Download } from "lucide-react";
import { APP_URL, APP_HOST } from "@/lib/site";

export function FinalCTA() {
  return (
    <section className="px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
        <h2 className="font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-7xl lg:col-span-7">
          Hungry?
          <br />
          <span className="text-primary">Obviously.</span>
        </h2>

        <div className="lg:col-span-5">
          <p className="max-w-md text-lg leading-7 text-secondary">
            Get Zappit on your Android phone and have your next craving sorted before the lecture ends.
          </p>
          <a
            href={APP_URL}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-5 text-base font-medium text-background transition-colors duration-150 hover:bg-primary-hover active:scale-[0.98]"
          >
            <Download size={18} strokeWidth={1.5} />
            Download for Android
          </a>
          <p className="mt-4 text-sm text-muted">Free download at {APP_HOST}</p>
        </div>
      </div>
    </section>
  );
}
