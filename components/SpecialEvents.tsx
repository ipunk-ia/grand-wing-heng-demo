import FadeIn from './FadeIn';

export default function SpecialEvents() {
    return (
        <section className="bg-primary pt-xl pb-0 text-center overflow-hidden relative">
            <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
                <FadeIn>
                    <span className="bg-secondary-container text-on-secondary-fixed font-label-md px-3 py-1 rounded-full uppercase tracking-widest mb-sm inline-block">Event Khusus</span>
                    <h2 className="font-display-lg text-[64px] text-white uppercase mb-sm tracking-wide">
                        Rayakan Momen Spesial Anda Bersama Kami
                    </h2>
                    <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl mx-auto mb-lg">
                        Tersedia private room untuk meeting, ulang tahun, dan pertemuan keluarga dengan minimum charge yang terjangkau.
                    </p>
                    <a
                        href="https://wa.me/628111363788?text=Halo%20Grand%20Wingheng,%20saya%20ingin%20info%20reservasi%20private%20room..."
                        className="inline-block bg-white text-primary font-headline-md text-[24px] tracking-wider px-xl py-sm rounded-full hover:bg-surface-variant transition-colors"
                    >
                        Info Reservasi
                    </a>
                </FadeIn>
                
                {/* Visual Element at bottom to blend into next section or just as decoration */}
                 <div className="mt-xl h-32 w-full bg-surface relative rounded-t-[50%] flex items-end justify-center overflow-hidden shadow-[inset_0_20px_20px_-20px_rgba(0,0,0,0.3)]">
                 </div>
            </div>
             <div className="absolute top-0 left-0 w-full h-full lattice-pattern opacity-10 pointer-events-none"></div>
        </section>
    );
}
