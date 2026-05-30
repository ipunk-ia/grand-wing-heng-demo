import Image from 'next/image';
import FadeIn from './FadeIn';

export default function Hero() {
  return (
    <section className="relative bg-primary-container min-h-[80vh] flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 lattice-pattern pointer-events-none"></div>
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-10 grid grid-cols-1 md:grid-cols-2 gap-lg items-center py-xl">
        <FadeIn className="flex flex-col space-y-md text-on-primary text-center md:text-left">
          <div className="inline-flex items-center self-center md:self-start bg-secondary-container text-on-secondary-container font-label-lg text-label-lg px-sm py-xs rounded-full animate-pulse-ring mb-sm">
            <span
              className="material-symbols-outlined text-sm mr-xs"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              schedule
            </span>
            OPEN 24 HOURS
          </div>
          <h1 className="font-display-lg text-display-lg md:text-[80px] md:leading-[80px] uppercase text-white drop-shadow-lg">
            LITTLE BITE, <br />
            <span className="text-secondary-container">BIG HAPPINESS.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary-container max-w-full md:max-w-2xl mx-auto md:mx-0">
            Authentic Hongkong Dimsum · Open 24 Hours · Kampung Kali, Semarang
          </p>
          <div className="pt-sm flex gap-4 justify-center md:justify-start">
            <button className="bg-secondary-container text-on-secondary-fixed font-headline-md tracking-wider text-[24px] px-xl py-sm rounded-full shadow-lg hover:scale-105 transition-transform">
              VIEW MENU
            </button>
            <button className="bg-transparent border-2 border-white text-white font-headline-md tracking-wider text-[24px] px-xl py-sm rounded-full shadow-lg hover:scale-105 hover:bg-white/10 transition-transform">
              ORDER NOW
            </button>
          </div>
        </FadeIn>
        <FadeIn delay={0.2} className="relative mt-lg md:mt-0">
          <div className="absolute inset-0 bg-secondary-container rounded-full blur-3xl opacity-20 transform translate-x-10 translate-y-10"></div>
          <div className="relative z-10 w-full max-w-[500px] mx-auto overflow-hidden rounded-xl shadow-2xl border-4 border-primary-fixed-dim transform -rotate-3 hover:rotate-0 transition-transform duration-500 aspect-video">
             <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWGH_fUn374e-ppJ5dA0elqAF1zMnFzEZjXF13TUOq_pWdMGBF7Wc2QjpOMidR97dJfK3jMrvoArOc4JlsIlJPFVQWZPNhoRxCih5JuChYwyyGfOEnRY38zFYbrHW78fGea_sfXW58QGuoS3xbe-8eTNY9xa2qiWEfLKmbhyjdsAC3YxrLrZN1mrG6DDrkDJQCxbuY2hbN9J1VVvLc_urz_EUfqwOgetpF0hxcsFK3cgn2sZ0ow_U08Ez5mkfIsJRAqxKmwJyqU-M"
              alt="Steaming Dimsum Basket"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
