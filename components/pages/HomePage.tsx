
import React, { useState, useEffect } from 'react';
import AnimatedSection from '../common/AnimatedSection';
import { dummyStrains } from '../../data/dummyData';
import { useTheme } from '../../hooks/useTheme';
import { Page } from '../../types';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const HeroSection = ({ onNavigate }: { onNavigate: (page: Page) => void }) => {
    const { theme } = useTheme();
    const [offsetY, setOffsetY] = useState(0);
    const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.3, triggerOnce: true });
    const title = "Beyond Cultivation";

    const handleScroll = () => setOffsetY(window.pageYOffset);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div ref={ref} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
             <div
                style={{ 
                    backgroundImage: `url(https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/Gemini_Generated_Image_cds9aocds9aocds9.png)`,
                    transform: `translateY(${offsetY * 0.4}px) scale(1.15)`
                }}
                className="absolute inset-0 bg-cover bg-center"
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>
            {theme === 'cinematic' && <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 via-transparent to-orange-900/20 opacity-50"></div>}

            <div className="relative z-10 text-center text-white p-6">
                 <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider uppercase">
                    {title.split(' ').map((word, i) => (
                        <span key={i} className="inline-block overflow-hidden pb-2 -mb-2">
                        <span
                            className="inline-block transform transition-transform duration-500 ease-out"
                            style={{
                                transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
                                transitionDelay: `${i * 100}ms`
                            }}
                        >
                            {word}&nbsp;
                        </span>
                        </span>
                    ))}
                </h1>
                <div className="overflow-hidden">
                    <p 
                        className="mt-4 font-heading text-xl md:text-2xl max-w-2xl mx-auto transition-all duration-500 ease-out"
                        style={{
                            transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
                            opacity: isVisible ? 1 : 0,
                            transitionDelay: `300ms`
                        }}
                    >
                        Experience the pinnacle of purity and potency.
                    </p>
                </div>
                <div 
                    className="mt-8 flex justify-center gap-4 transition-all duration-500 ease-out"
                    style={{
                        transform: isVisible ? 'translateY(0)' : 'translateY(50%)',
                        opacity: isVisible ? 1 : 0,
                        transitionDelay: `400ms`
                    }}
                >
                    <button onClick={() => onNavigate('strains')} className="px-8 py-3 font-semibold rounded-full bg-light-accent text-white dark:bg-dark-accent dark:text-dark-bg transition-all duration-300 hover:scale-105 shadow-glow-orange-dark">
                        Explore Strains
                    </button>
                    <button onClick={() => onNavigate('story')} className="px-8 py-3 font-semibold rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105">
                        Our Story
                    </button>
                </div>
            </div>
        </div>
    );
}

const StrainsTeaser = ({ onNavigate }: { onNavigate: (page: Page, strainId: number) => void }) => {
    return (
        <div className="py-20 md:py-32 bg-light-bg-secondary dark:bg-dark-bg-secondary">
            <div className="container mx-auto px-6 text-center">
                <AnimatedSection>
                    <h2 className="font-heading text-4xl md:text-5xl font-bold">Curated Genetics</h2>
                    <p className="mt-4 max-w-xl mx-auto text-light-text/70 dark:text-dark-text-soft">
                        Each strain is a masterpiece, meticulously selected and cultivated to deliver an unparalleled experience.
                    </p>
                </AnimatedSection>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dummyStrains.slice(0, 3).map((strain, index) => (
                        <AnimatedSection key={strain.id} delay={`delay-${index * 150}`}>
                             <div 
                                onClick={() => onNavigate('strains', strain.id)}
                                role="button"
                                tabIndex={0}
                                className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-light-accent dark:focus:ring-dark-accent"
                             >
                                <img src={strain.imageUrl} alt={strain.name} className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-6 text-left">
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${strain.type === 'Sativa' ? 'bg-orange-500/80' : strain.type === 'Indica' ? 'bg-indigo-500/80' : 'bg-teal-500/80'} text-white`}>{strain.type}</span>
                                    <h3 className="mt-2 text-2xl font-bold text-white font-satoshi">{strain.name}</h3>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    );
};

const FacilityTeaser = ({ onNavigate }: { onNavigate: (page: Page) => void }) => {
    return (
        <div className="py-20 md:py-32">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <AnimatedSection>
                        <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                             <img src="https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/precision.png" alt="Facility" className="absolute inset-0 w-full h-full object-cover"/>
                        </div>
                    </AnimatedSection>
                    <AnimatedSection delay="delay-200">
                        <h2 className="font-heading text-4xl md:text-5xl font-bold">Precision & Purity</h2>
                        <p className="mt-6 text-lg text-light-text/80 dark:text-dark-text-soft">
                            Our state-of-the-art facility is the heart of our operation. We combine sustainable practices with cutting-edge technology to create the perfect environment for our plants to thrive, ensuring every product is clean, consistent, and potent.
                        </p>
                         <button onClick={() => onNavigate('facility')} className="mt-8 px-8 py-3 font-semibold rounded-full bg-light-accent text-white dark:bg-dark-accent dark:text-dark-bg transition-transform duration-300 hover:scale-105">
                            Tour the Facility
                        </button>
                    </AnimatedSection>
                </div>
            </div>
        </div>
    );
};


const HomePage: React.FC<{ onNavigate: (page: Page, strainId?: number) => void }> = ({ onNavigate }) => {
    return (
        <div>
            <HeroSection onNavigate={onNavigate} />
            <StrainsTeaser onNavigate={onNavigate} />
            <FacilityTeaser onNavigate={onNavigate} />
        </div>
    );
};

export default HomePage;