import FadeIn from './FadeIn';

export default function BrandStatement() {
  return (
    <section className="bg-surface-container-lowest py-xl">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop text-center">
        <FadeIn>
          <h2 className="font-display-lg text-[64px] text-primary uppercase mb-sm tracking-wide">
            Morning Made Delicious.
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-lg">
            Authentic Hong Kong dimsum since day one — hakau, siomay, ceker, bubur, and more. 
            Open 24 hours so you're never too early or too late for a good meal. 
            Dine-in, takeaway, and delivery available.
          </p>
          <div className="flex items-center justify-center gap-sm max-w-4xl mx-auto w-full">
            <span className="material-symbols-outlined text-4xl text-secondary-container opacity-50 relative -translate-y-2">
              format_quote
            </span>
            <p className="font-headline-md tracking-wider text-[24px] md:text-[28px] text-on-surface w-full max-w-3xl italic uppercase m-0 leading-tight">
              "One of the best Chinese food in town"
            </p>
            <span className="material-symbols-outlined text-4xl text-secondary-container opacity-50 relative translate-y-2 rotate-180">
              format_quote
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-md mt-xl">
              <div className="flex items-center space-x-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">schedule</span>
                  <span className="font-label-lg text-label-lg uppercase">Buka 24 Jam</span>
              </div>
              <div className="flex items-center space-x-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">restaurant</span>
                  <span className="font-label-lg text-label-lg uppercase">Dine-in</span>
              </div>
              <div className="flex items-center space-x-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">takeout_dining</span>
                  <span className="font-label-lg text-label-lg uppercase">Takeaway</span>
              </div>
              <div className="flex items-center space-x-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">delivery_dining</span>
                  <span className="font-label-lg text-label-lg uppercase">Delivery</span>
              </div>
              <div className="flex items-center space-x-2 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">groups</span>
                  <span className="font-label-lg text-label-lg uppercase">Cocok untuk Keluarga</span>
              </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
