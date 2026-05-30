import Image from 'next/image';
import FadeIn from './FadeIn';

export default function SnackBox() {
  return (
    <section className="bg-surface-container py-xl">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <FadeIn className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-lg border border-outline-variant flex flex-col md:flex-row">
          <div className="md:w-1/2 relative bg-surface-variant min-h-[300px] md:min-h-[400px]">
            <Image
              alt="Snack Box Packages"
              className="absolute inset-0 w-full h-full object-cover"
              fill
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmkceM8MhweSv69J11601a5HP1Talr8JMLiG8EY162rP0Sl-iohGIFGpy_NCQG-Kyh0lbaIHNRBHWuAazUDUzOt5v5-r2bZ-r0y9pYTL67SPh4gFaxRvTGzyDUGK4tk_St7ZmCXhhLI8bjMtfCrs4hVlVDCFLAH2fGXiD1UWmyrfrVhz7IHJpRmDKGvlRFGTGlZhZFAa7HLyXKaflGYgSMtIfbqudFsMWkdA3QsrhVRX6CYb8meLGzohAJ_EG0Dv1sJjBtJhjuL-A"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:w-1/2 p-lg md:p-xl flex flex-col justify-center bg-primary-container text-on-primary">
            <h2 className="font-display-lg text-[64px] leading-tight uppercase mb-sm">
              Snack Box &amp; <br />
              <span className="text-secondary-container">Dimsum Platter</span>
            </h2>
            <p className="font-body-lg text-body-lg mb-md opacity-90">
              Perfect untuk ulang tahun, anniversary, arisan, pertunangan, syukuran, dan pesta. Mulai dari Rp 300.000
            </p>
            <div className="bg-primary px-md py-sm rounded-lg inline-block self-start mb-lg border border-primary-fixed-dim">
              <span className="font-label-sm text-label-sm opacity-80 uppercase tracking-wider block">
                Starting from
              </span>
              <span className="font-headline-md tracking-wider text-[32px] text-secondary-container mt-1 block leading-none">
                Rp 300.000
              </span>
            </div>
            <a 
              href="https://wa.me/628111363788" 
              className="bg-secondary-container text-on-secondary-fixed text-center font-headline-md tracking-wider text-[24px] px-lg py-sm rounded-full self-start hover:bg-[#FFE066] transition-colors"
            >
              Order Package
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
