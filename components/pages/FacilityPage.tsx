import React from 'react';
import AnimatedSection from '../common/AnimatedSection';

// FIX: Changed icon type from JSX.Element to React.ReactNode to resolve JSX namespace error.
// FIX: Changed ProcessStep to be a React.FC and passed props explicitly to resolve a TypeScript error where the 'key' prop was being incorrectly type-checked.
const ProcessStep: React.FC<{ icon: React.ReactNode, title: string, description: string, index: number }> = ({ icon, title, description, index }) => (
    <AnimatedSection delay={`delay-${index * 150}`}>
        <div className="text-center p-6 rounded-2xl bg-light-bg dark:bg-dark-bg-secondary group hover:bg-white/50 dark:hover:bg-dark-bg transition-all duration-300">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-light-accent/10 dark:bg-dark-accent/10 text-light-accent dark:text-dark-accent mx-auto transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow-orange-light dark:group-hover:shadow-glow-orange-dark">
                {icon}
            </div>
            <h3 className="mt-5 text-xl font-bold font-satoshi">{title}</h3>
            <p className="mt-2 text-sm text-light-text/70 dark:text-dark-text-soft">{description}</p>
        </div>
    </AnimatedSection>
);

const FacilityPage: React.FC = () => {
    const steps = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 01-1.022.547m16.5 0a2 2 0 01.547 1.022l.477 2.387a6 6 0 01-.517 3.86l-.158.318a6 6 0 01-.517 3.86l-2.387.477a2 2 0 01-1.022.547m0-16.5a2 2 0 00-.547-1.022l-.477-2.387a6 6 0 00-3.86-.517l-.318-.158a6 6 0 00-3.86-.517L6.05 2.79a2 2 0 00-1.806-.547a2 2 0 01-1.022-.547m16.5 0a2 2 0 01-.547 1.022l-.477 2.387a6 6 0 01.517 3.86l.158.318a6 6 0 01.517 3.86l2.387.477a2 2 0 011.022.547M4.58 15.428a2 2 0 001.022.547l2.387.477a6 6 0 003.86-.517l.318-.158a6 6 0 013.86-.517l2.387-.477a2 2 0 001.806-.547a2 2 0 011.022-.547" /></svg>,
            title: 'Clone & Veg',
            description: 'Healthy, genetically superior mother plants provide cuttings that grow into robust vegetative plants under 18-hour light cycles.'
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
            title: 'Flowering',
            description: 'Plants are moved to flowering rooms with 12-hour light cycles to induce budding, using precision spectrum lighting to maximize trichome production.'
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M4 17v4m-1-2h4m11-4v4m-1-2h4m-4-10h4M17 5v4" /></svg>,
            title: 'Harvest & Trim',
            description: 'At peak maturity, plants are harvested and carefully hand-trimmed to preserve the delicate trichomes and shape of the buds.'
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
            title: 'Cure & Package',
            description: 'A slow, meticulous curing process in controlled environments enhances flavor and potency before products are hand-packaged for freshness.'
        },
    ];

    return (
        <div className="overflow-x-hidden">
            <AnimatedSection>
                <div className="pt-20 pb-10 text-center">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wider">The Art of Science</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-light-text/70 dark:text-dark-text-soft">
                        Where innovation, sustainability, and passion converge to cultivate perfection.
                    </p>
                </div>
            </AnimatedSection>

            <section className="py-16">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <AnimatedSection>
                            <img src="https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/f.control.png" alt="Clean Room" className="rounded-2xl shadow-xl w-full" />
                        </AnimatedSection>
                        <AnimatedSection>
                            <h2 className="font-heading text-4xl font-bold">Controlled Environment</h2>
                            <p className="mt-4 text-light-text/80 dark:text-dark-text-soft">
                                Our sealed, positive-pressure clean rooms create a fortress against contaminants. We meticulously control temperature, humidity, and CO2 levels, ensuring our plants experience zero stress and can reach their full genetic potential.
                            </p>
                        </AnimatedSection>
                    </div>
                </div>
            </section>
            
            <section className="py-16 bg-light-bg-secondary dark:bg-dark-bg-secondary">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <AnimatedSection className="lg:order-2">
                             <img src="https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/f.living.png" alt="Living Soil" className="rounded-2xl shadow-xl w-full" />
                        </AnimatedSection>
                        <AnimatedSection className="lg:order-1">
                            <h2 className="font-heading text-4xl font-bold">Living Soil & Water Purity</h2>
                            <p className="mt-4 text-light-text/80 dark:text-dark-text-soft">
                                We utilize a proprietary living soil blend, teeming with beneficial microbes that nourish our plants naturally. Water is purified through a multi-stage reverse osmosis system, guaranteeing only the purest H2O touches our crop.
                            </p>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            <section className="py-20 text-center">
                 <div className="container mx-auto px-6">
                    <AnimatedSection>
                        <h2 className="font-heading text-4xl font-bold">Our Process from Seed to Sale</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-light-text/70 dark:text-dark-text-soft">
                            Transparency and meticulous care at every stage define the EXOTICUS standard.
                        </p>
                    </AnimatedSection>
                    <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* FIX: Switched to passing props explicitly instead of spreading to avoid a TypeScript issue where the 'key' prop was being incorrectly included in the component's type when using prop spreading. */}
                        {steps.map((step, index) => (
                           <ProcessStep key={step.title} icon={step.icon} title={step.title} description={step.description} index={index} />
                        ))}
                    </div>
                 </div>
            </section>
        </div>
    );
};

export default FacilityPage;