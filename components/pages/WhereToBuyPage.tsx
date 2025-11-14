
import React from 'react';
import { dummyRetailers } from '../../data/dummyData';
import AnimatedSection from '../common/AnimatedSection';

const RetailerCard = ({ retailer }: { retailer: typeof dummyRetailers[0] }) => (
    <div className="bg-light-bg dark:bg-dark-bg-secondary rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row transition-all duration-300 hover:shadow-xl hover:scale-105">
        <img src={retailer.imageUrl} alt={retailer.name} className="w-full md:w-1/3 h-48 md:h-auto object-cover" />
        <div className="p-6">
            <h3 className="text-xl font-bold font-satoshi">{retailer.name}</h3>
            <p className="mt-2 text-sm text-light-text/70 dark:text-dark-text-soft">{retailer.address}, {retailer.city}</p>
            <p className="mt-1 text-sm text-light-text/70 dark:text-dark-text-soft">{retailer.phone}</p>
            <button className="mt-4 px-5 py-2 text-sm font-semibold rounded-full border border-light-accent text-light-accent dark:border-dark-accent dark:text-dark-accent transition-colors duration-300 hover:bg-light-accent hover:text-white dark:hover:bg-dark-accent dark:hover:text-dark-bg">
                Get Directions
            </button>
        </div>
    </div>
);

const WhereToBuyPage: React.FC = () => {
    return (
        <div className="bg-light-bg-secondary dark:bg-dark-bg min-h-screen">
            <AnimatedSection>
                <div className="pt-20 pb-10 text-center">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wider">Find EXOTICUS</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-light-text/70 dark:text-dark-text-soft">
                        Find our products at these premier licensed retailers near you.
                    </p>
                </div>
            </AnimatedSection>

            <AnimatedSection>
                <div className="container mx-auto px-6 py-12">
                    <div className="h-96 rounded-2xl overflow-hidden bg-cover bg-center shadow-lg" style={{ backgroundImage: "url('https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/find.png')" }}>
                        {/* This would be an interactive map component */}
                    </div>
                </div>
            </AnimatedSection>

            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {dummyRetailers.map((retailer, index) => (
                        <AnimatedSection key={retailer.id} delay={`delay-${(index % 2) * 100}`}>
                            <RetailerCard retailer={retailer} />
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WhereToBuyPage;
