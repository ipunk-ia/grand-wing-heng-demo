import FadeIn from './FadeIn';

export default function Strip() {
  return (
    <section className="bg-[#003b1a] py-md relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 lattice-pattern pointer-events-none opacity-20"></div>
      <FadeIn className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-md z-10 text-center">
        <span
          className="material-symbols-outlined text-secondary-container text-4xl animate-pulse"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          nightlight_round
        </span>
        <h2 className="font-headline-lg tracking-wider text-[32px] md:text-[40px] text-white uppercase m-0 leading-none">
          Lapar jam 3 pagi? Kami tetap buka.
        </h2>
        <div className="bg-error text-on-error font-label-lg text-label-lg px-sm py-xs rounded-full animate-bounce uppercase">
          Open Now
        </div>
      </FadeIn>
    </section>
  );
}
