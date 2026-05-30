import FadeIn from './FadeIn';

export default function Contact() {
  return (
    <section className="py-xl bg-tertiary-fixed text-center">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <FadeIn>
          <h2 className="font-display-lg text-[64px] text-primary uppercase mb-md tracking-wide">
            Pesan Sekarang
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-xl mx-auto">
            Skip the line and order directly via WhatsApp for delivery or takeaway.
          </p>
          <a
            className="inline-flex items-center justify-center bg-primary-container text-on-primary font-headline-md tracking-wider text-[28px] px-xl py-md rounded-full hover:bg-primary transition-colors shadow-lg group"
            href="https://wa.me/628111363788?text=Halo%20Grand%20Wingheng,%20saya%20ingin%20memesan%20/%20reservasi..."
            target="_blank"
            rel="noreferrer"
          >
            <span
              className="material-symbols-outlined mr-sm text-3xl group-hover:animate-bounce"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              chat
            </span>
            WhatsApp 0811-1363-788
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
