
import React from 'react';
import { dummyMerchandise } from '../../data/dummyData';
import AnimatedSection from '../common/AnimatedSection';

const MerchCard = ({ item }: { item: typeof dummyMerchandise[0] }) => (
    <div className="group relative overflow-hidden rounded-2xl bg-light-bg dark:bg-dark-bg-secondary shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
        <div className="absolute top-4 right-4 z-10 px-4 py-1.5 bg-light-accent dark:bg-dark-accent text-white dark:text-dark-bg rounded-full font-bold text-sm">
            ${item.price.toFixed(2)}
        </div>
        <div className="overflow-hidden h-80">
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="p-6 text-center">
            <p className="text-sm text-light-text/60 dark:text-dark-text-soft">{item.category}</p>
            <h3 className="mt-1 text-lg font-bold font-satoshi">{item.name}</h3>
            <button className="mt-4 w-full px-6 py-2.5 font-semibold rounded-full bg-light-accent/10 text-light-accent dark:bg-dark-accent/10 dark:text-dark-accent transition-all duration-300 hover:bg-light-accent hover:text-white dark:hover:bg-dark-accent dark:hover:text-dark-bg">
                Add to Cart
            </button>
        </div>
    </div>
);

const MerchPage: React.FC = () => {
    return (
        <div className="bg-light-bg-secondary dark:bg-dark-bg min-h-screen">
             <AnimatedSection>
                <div className="pt-20 pb-10 text-center">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wider">Wear the Vibe</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-light-text/70 dark:text-dark-text-soft">
                        Exclusive gear for the EXOTICUS community. Premium quality, timeless design.
                    </p>
                </div>
            </AnimatedSection>
            
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dummyMerchandise.map((item, index) => (
                        <AnimatedSection key={item.id} delay={`delay-${(index % 3) * 100}`}>
                            <MerchCard item={item} />
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MerchPage;
