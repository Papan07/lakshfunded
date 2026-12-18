export function HeroDiscountCartoon() {
  return (
    <div className="relative h-full w-full select-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/hero-cartoon/heroc-fullbody.png"
        alt="Full-body cartoon character pointing to exclusive LF10 discount coupon code"
        draggable={false}
        className="pointer-events-none h-full w-full object-contain"
      />
    </div>
  );
}
