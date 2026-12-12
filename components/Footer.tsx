import { CONTACT_EMAIL, DOWNLOAD_URL, PRIVACY_URL, TERMS_URL } from "@/lib/site";

const links = [
  { href: "/#why", label: "Why Zappit" },
  { href: "/#day", label: "A day on Zappit" },
  { href: "/#how", label: "How it works" },
  { href: DOWNLOAD_URL, label: "Download" },
];

export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-12 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-start">
        <div>
          <p className="flex items-center gap-3 text-base font-medium">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.png" alt="" className="h-7 w-7 rounded-md" />
            Zappit
          </p>
          <p className="mt-3 max-w-xs text-sm text-secondary">Campus food, delivered. Made by students who were also too lazy to walk.</p>
        </div>

        <nav className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-secondary sm:flex sm:gap-8">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="transition-colors duration-150 hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row">
        <span>© 2026 Zappit · Android only, for now</span>
        <span className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={PRIVACY_URL} className="transition-colors duration-150 hover:text-foreground">Privacy</a>
          <a href={TERMS_URL} className="transition-colors duration-150 hover:text-foreground">Terms</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors duration-150 hover:text-foreground">{CONTACT_EMAIL}</a>
        </span>
      </div>
    </footer>
  );
}
