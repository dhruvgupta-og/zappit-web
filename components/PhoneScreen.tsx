/* eslint-disable @next/next/no-img-element */
import { APP_SCREEN } from "@/lib/site";

// The real Zappit app home screen, shown inside the hero phone.
export function PhoneScreen() {
  return (
    <div className="pointer-events-none relative h-[670px] w-[310px] select-none overflow-hidden rounded-[36px] bg-background">
      <img
        src={APP_SCREEN}
        alt="Zappit app home screen"
        width={1033}
        height={2228}
        draggable={false}
        fetchPriority="high"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
