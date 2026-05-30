import FadeIn from './FadeIn';

export default function Locations() {
  const branches = [
    {
      title: 'Kampung Kali',
      address: 'Jl. Mayor Jend. D.I. Panjaitan No.47B, Semarang Tengah',
      hours: 'Buka 24 Jam',
    },
    {
      title: 'K. Gading',
      address: 'Kelapa Gading, Jakarta Utara',
      hours: 'Tersedia',
    },
    {
      title: 'PIK / Surabaya',
      address: 'Pantai Indah Kapuk & Surabaya Pusat',
      hours: '06:00–00:00 (PIK)',
    },
  ];

  return (
    <section className="py-xl bg-surface">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <FadeIn>
          <h2 className="font-headline-lg text-[40px] text-on-background uppercase text-center mb-lg">
            Temukan Kami
          </h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {branches.map((branch, idx) => (
            <FadeIn
              key={branch.title}
              delay={idx * 0.15}
            >
              <div className="bg-surface-container-lowest p-md rounded-xl border border-[#C8E6C9] hover:shadow-[0_8px_24px_rgba(26,122,60,0.15)] transition-shadow cursor-pointer group h-full flex flex-col">
                <div className="flex items-start justify-between mb-sm">
                  <h3 className="font-headline-md text-[28px] tracking-wider text-primary uppercase">
                    {branch.title}
                  </h3>
                  <span className="material-symbols-outlined text-secondary-container">
                    location_on
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-4 flex-grow">
                  {branch.address}
                </p>
                <div className="flex items-center justify-between mt-auto">
                    <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-bold text-on-surface-variant">
                      {branch.hours}
                    </span>
                    <a
                      className="font-label-lg text-label-lg text-primary-container group-hover:underline"
                      href="#"
                    >
                      Buka Maps
                    </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
