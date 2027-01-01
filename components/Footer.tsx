import { CONTACT_EMAIL, DOWNLOAD_URL, POLICIES } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-foot">
      <span className="lg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon.png" width={36} height={36} alt="" />
        Zappit
      </span>
      <a href={DOWNLOAD_URL}>Download</a>
      {POLICIES.map((p) => (
        <a key={p.href} href={p.href}>{p.label}</a>
      ))}
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      <p>Made by students who were also too lazy to walk. Canteens, names, orders and the map in the phone screens are samples.</p>
    </footer>
  );
}
