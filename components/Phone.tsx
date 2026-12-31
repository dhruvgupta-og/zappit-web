// A phone frame around an app screen from /public/screens.
export function Phone({ screen, alt, lazy = true }: { screen: string; alt: string; lazy?: boolean }) {
  return (
    <div className="ph">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/screens/${screen}.webp`} width={672} height={1399} alt={alt} loading={lazy ? "lazy" : "eager"} />
    </div>
  );
}
