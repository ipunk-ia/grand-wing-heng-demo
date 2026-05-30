import Image from 'next/image';
import FadeIn from './FadeIn';

export default function Testimonials() {
  const reviews = [
    { name: 'Sarah L.', text: 'The hakao is the best in town. We come here after every night shift.' },
    { name: 'Bpk. Hendro', text: 'Tempat favorit keluarga liburan. Rasa autentik, pelayanan cepat walau ramai.' },
    { name: 'Amanda Tj.', text: 'Open 24 hours is a lifesaver. You can always count on consistent quality here.' },
  ];

  return (
    <section className="bg-surface-variant py-xl relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        <FadeIn>
            <div className="text-center mb-xl">
                 <h2 className="font-headline-lg text-[40px] text-on-surface uppercase mb-xs">Apa Kata Mereka</h2>
                 <p className="font-body-md text-body-md text-on-surface-variant">Ribuan pelanggan puas dengan rasa autentik kami.</p>
            </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {reviews.map((review, idx) => (
            <FadeIn key={review.name} delay={idx * 0.15}>
              <div className="bg-surface-container-lowest p-lg rounded-2xl shadow-sm border border-outline-variant h-full flex flex-col">
                <div className="flex text-secondary-container mb-md">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body-lg text-body-lg text-on-surface flex-grow italic mb-md">
                  "{review.text}"
                </p>
                <div className="flex flex-col mt-auto">
                   <div className="w-12 h-1 bg-primary mb-3 rounded-full"></div>
                   <p className="font-label-lg text-label-lg uppercase tracking-wider text-on-surface-variant">
                    {review.name}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
