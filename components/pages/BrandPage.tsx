
import React from 'react';
import AnimatedSection from '../common/AnimatedSection';

// FIX: Changed icon type from JSX.Element to React.ReactNode to resolve JSX namespace error.
const ValueCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="p-8 bg-light-bg dark:bg-dark-bg-secondary rounded-2xl text-center transition-all duration-300 hover:scale-105 hover:shadow-xl">
        <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-light-accent/10 dark:bg-dark-accent/10 text-light-accent dark:text-dark-accent">
            {icon}
        </div>
        <h3 className="mt-6 text-2xl font-bold font-satoshi">{title}</h3>
        <p className="mt-2 text-light-text/70 dark:text-dark-text-soft">{description}</p>
    </div>
);

const BrandPage: React.FC = () => {
    const values = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M4 17v4m-1-2h4m11-4v4m-1-2h4m-4-10h4M17 5v4" /></svg>,
            title: 'Unwavering Quality',
            description: 'From clone to cure, every step is obsessed over to ensure unparalleled quality, potency, and purity in every product.'
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
            title: 'Passionate Innovation',
            description: 'We relentlessly pursue new genetics and refine our cultivation techniques to push the boundaries of what cannabis can be.'
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
            title: 'Sustainable Practices',
            description: 'Our commitment to the plant is matched by our commitment to the planet. We use sustainable methods to minimize our footprint.'
        }
    ];

    return (
        <div className="bg-light-bg-secondary dark:bg-dark-bg">
            <AnimatedSection>
                <div className="pt-20 pb-10 text-center">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wider">The EXOTICUS Ethos</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-light-text/70 dark:text-dark-text-soft">
                        More than a brand, we are a collective driven by a shared set of core values.
                    </p>
                </div>
            </AnimatedSection>
            
            <div className="py-16">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <AnimatedSection key={value.title} delay={`delay-${index * 150}`}>
                                <ValueCard {...value} />
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </div>

            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <AnimatedSection>
                            <img src="https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/comunity2.png" alt="Community" className="rounded-2xl shadow-xl w-full" />
                        </AnimatedSection>
                        <AnimatedSection>
                            <h2 className="font-heading text-4xl font-bold">For the Community</h2>
                            <p className="mt-4 text-light-text/80 dark:text-dark-text-soft">
                                We believe in the power of cannabis to connect and heal. EXOTICUS is dedicated to educating our community, destigmatizing the plant, and fostering a culture of responsible enjoyment and wellness. We're not just selling a product; we're cultivating a lifestyle.
                            </p>
                        </AnimatedSection>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BrandPage;
