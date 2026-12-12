/* eslint-disable @next/next/no-img-element */

// The real Zappit app home screen, shown inside the hero phone.
// Served from zappit.shop. To host it here instead, save it as /public/app-home.png and change APP_SCREEN.
const APP_SCREEN = "https://www.zappit.shop/zappit/screens/home.png";

export function PhoneScreen() {
  return (
    <div className="pointer-events-none relative h-[670px] w-[310px] select-none overflow-hidden rounded-[36px] bg-[#0B132B]">
      <img
        src={APP_SCREEN}
        alt="Zappit app home screen"
        width={1033}
        height={2228}
        draggable={false}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
