import FadeIn from './FadeIn';

export default function Features() {
  return (
    <section className="bg-tertiary-fixed py-xl">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <FadeIn className="text-center mb-lg">
          <h2 className="font-headline-lg text-[40px] md:text-display-lg text-primary uppercase">
            Morning Made Delicious.
          </h2>
        </FadeIn>
        <FadeIn delay={0.1} className="grid grid-cols-2 md:grid-cols-4 gap-md">
          <div className="flex flex-col items-center p-md bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
            <span
              className="material-symbols-outlined text-5xl text-primary-container mb-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              schedule
            </span>
            <span className="font-label-lg text-label-lg text-on-surface">
              24 Hours
            </span>
          </div>
          <div className="flex flex-col items-center p-md bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
            <span
              className="material-symbols-outlined text-5xl text-primary-container mb-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              restaurant
            </span>
            <span className="font-label-lg text-label-lg text-on-surface">
              Dine-in
            </span>
          </div>
          <div className="flex flex-col items-center p-md bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
            <span
              className="material-symbols-outlined text-5xl text-primary-container mb-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              takeout_dining
            </span>
            <span className="font-label-lg text-label-lg text-on-surface">
              Takeaway
            </span>
          </div>
          <div className="flex flex-col items-center p-md bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
            <span
              className="material-symbols-outlined text-5xl text-primary-container mb-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              two_wheeler
            </span>
            <span className="font-label-lg text-label-lg text-on-surface">
              Delivery
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
