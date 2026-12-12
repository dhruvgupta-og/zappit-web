import { APP_URL } from "@/lib/site";

const links = [
  { href: "/#why", label: "Why Zappit" },
  { href: "/#day", label: "A day on Zappit" },
  { href: "/#how", label: "How it works" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3 text-lg font-medium">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.png" alt="" className="h-8 w-8 rounded-lg" />
          Zappit
        </a>

        <nav className="hidden items-center gap-8 text-sm text-secondary md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors duration-150 hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={APP_URL}
          className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary-hover active:scale-[0.98]"
        >
          Get the app
        </a>
      </div>
    </header>
  );
}
