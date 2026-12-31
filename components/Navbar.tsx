import Link from "next/link";
import { DOWNLOAD_URL } from "@/lib/site";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#day", label: "What to order" },
  { href: "/#install", label: "Install help" },
];

export function Navbar() {
  return (
    <header className="site-head">
      <Link className="lg" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon.png" width={36} height={36} alt="" />
        Zappit
      </Link>
      <nav aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
      <Link className="btn s" href={DOWNLOAD_URL}>
        Download
      </Link>
    </header>
  );
}
