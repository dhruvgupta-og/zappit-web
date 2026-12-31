import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

// Shared layout for text pages like Privacy and Terms.
export function LegalPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="px-6 pb-24 pt-16 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-150 hover:text-foreground">
            <ArrowLeft size={16} strokeWidth={1.5} />
            Back to Zappit
          </Link>
          <h1 className="mt-8 font-display text-4xl font-medium tracking-[-0.02em] md:text-5xl">{title}</h1>
          <p className="mt-6 text-lg leading-7 text-secondary">{intro}</p>
          <div className="mt-12 space-y-10 border-t border-line pt-10">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="flex gap-3 text-xl font-medium tracking-normal">
        <span className="tabular-nums text-muted">{n}</span>
        {title}
      </h2>
      <div className="mt-3 pl-7 text-base leading-7 text-secondary">{children}</div>
    </section>
  );
}
