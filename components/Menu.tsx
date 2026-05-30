import FadeIn from './FadeIn';

export default function Menu() {
  const menuItems = [
    { title: 'Dimsum Platter', desc: 'Assorted premium dimsum selected for the best experience.', price: 'Rp 75.000' },
    { title: 'Ceker Ayam', desc: 'Classic braised chicken feet with black bean sauce.', price: 'Rp 25.000' },
    { title: 'Hakao', desc: 'Translucent shrimp dumplings, steamed to perfection.', price: 'Rp 28.000' },
    { title: 'Siomay', desc: 'Pork and shrimp dumplings topped with tobiko.', price: 'Rp 26.000' },
    { title: 'Bubur Ayam', desc: 'Comforting chicken congee with crispy youtiao.', price: 'Rp 35.000' },
    { title: 'Pangsit Kuah', desc: 'Wontons in clear, savory broth with scallions.', price: 'Rp 32.000' },
  ];

  return (
    <section className="py-xl bg-surface">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex justify-between items-end mb-lg border-b border-surface-variant pb-sm">
          <h2 className="font-headline-lg text-[40px] text-on-background uppercase">Menu Andalan</h2>
          <a
            className="font-label-lg text-label-lg text-primary-container hover:underline flex items-center mb-2"
            href="#"
          >
            See All <span className="material-symbols-outlined ml-xs text-sm">arrow_forward</span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {menuItems.map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.1}>
              <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-[#C8E6C9] group hover:shadow-lg transition-all duration-300">
                <div className="h-48 bg-gradient-to-br from-secondary-container/20 to-secondary-container/40 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-6xl text-on-surface opacity-10 font-light">
                      restaurant_menu
                    </span>
                  </div>
                  <div className="absolute top-sm right-sm bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm px-3 py-1.5 rounded-full shadow-sm">
                    {item.price}
                  </div>
                </div>
                <div className="p-md">
                  <h3 className="font-headline-md tracking-wider text-[28px] text-on-surface mb-xs uppercase">
                    {item.title}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm line-clamp-2">
                    {item.desc}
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
