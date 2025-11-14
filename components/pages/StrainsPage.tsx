
import React, { useState, useEffect } from 'react';
import { dummyStrains } from '../../data/dummyData';
import { Strain } from '../../types';
import AnimatedSection from '../common/AnimatedSection';

const TerpeneIcon = ({ color }: { color: string }) => (
    <svg className={`w-6 h-6 ${color}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);

const StrainCard: React.FC<{ strain: Strain; onClick: () => void }> = ({ strain, onClick }) => (
    <div
        className="group cursor-pointer bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
        onClick={onClick}
    >
        <div className="overflow-hidden h-64">
            <img src={strain.imageUrl} alt={strain.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="p-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold font-satoshi">{strain.name}</h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${strain.type === 'Sativa' ? 'bg-orange-500/20 text-orange-800 dark:text-orange-300' : strain.type === 'Indica' ? 'bg-indigo-500/20 text-indigo-800 dark:text-indigo-300' : 'bg-teal-500/20 text-teal-800 dark:text-teal-300'}`}>{strain.type}</span>
            </div>
            <p className="mt-2 text-sm text-light-text/70 dark:text-dark-text-soft h-10">{strain.description.substring(0, 70)}...</p>
        </div>
    </div>
);

const StrainModal: React.FC<{ strain: Strain; onClose: () => void }> = ({ strain, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-light-bg dark:bg-dark-bg-secondary rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="relative">
                <img src={strain.imageUrl} alt={strain.name} className="w-full h-64 md:h-80 object-cover rounded-t-3xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-light-bg dark:from-dark-bg-secondary to-transparent"></div>
                <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 text-white rounded-full p-2 hover:bg-white/40 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div className="absolute bottom-6 left-6 md:left-10">
                    <h2 className="text-4xl md:text-5xl font-bold font-satoshi text-light-text dark:text-dark-text">{strain.name}</h2>
                    <p className={`mt-1 font-semibold ${strain.type === 'Sativa' ? 'text-orange-500' : strain.type === 'Indica' ? 'text-indigo-500' : 'text-teal-500'}`}>{strain.type}</p>
                </div>
            </div>
            <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <h3 className="font-bold text-lg">Description</h3>
                    <p className="mt-2 text-light-text/80 dark:text-dark-text-soft">{strain.description}</p>
                    <h3 className="font-bold text-lg mt-6">Reported Effects</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {strain.effects.map(effect => (
                            <span key={effect} className="px-3 py-1 text-sm rounded-full bg-light-bg-secondary dark:bg-dark-bg text-light-text/80 dark:text-dark-text-soft">{effect}</span>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="font-bold text-lg">Dominant Terpenes</h3>
                    <ul className="mt-2 space-y-3">
                        {strain.terpenes.map(terp => (
                            <li key={terp.name} className="flex items-center gap-3">
                                <TerpeneIcon color={terp.iconColor} />
                                <span className="text-light-text/90 dark:text-dark-text">{terp.name}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    </div>
  );
};


interface StrainsPageProps {
    activeStrainId: number | null;
    clearActiveStrainId: () => void;
}

const StrainsPage: React.FC<StrainsPageProps> = ({ activeStrainId, clearActiveStrainId }) => {
    const [selectedStrain, setSelectedStrain] = useState<Strain | null>(null);

    useEffect(() => {
        if (activeStrainId) {
            const strainToSelect = dummyStrains.find(s => s.id === activeStrainId);
            if (strainToSelect) {
                setSelectedStrain(strainToSelect);
            }
        }
    }, [activeStrainId]);

    const handleCloseModal = () => {
        setSelectedStrain(null);
        clearActiveStrainId();
    };

    return (
        <div className="min-h-screen">
            <AnimatedSection>
                <div className="pt-20 pb-10 text-center">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wider">Our Strain Library</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-light-text/70 dark:text-dark-text-soft">
                        Explore our exclusive collection of premium genetics, each with a unique profile and experience.
                    </p>
                </div>
            </AnimatedSection>

            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {dummyStrains.map((strain, index) => (
                        <AnimatedSection key={strain.id} delay={`delay-${(index % 4) * 100}`}>
                            <StrainCard strain={strain} onClick={() => setSelectedStrain(strain)} />
                        </AnimatedSection>
                    ))}
                </div>
            </div>

            {selectedStrain && <StrainModal strain={selectedStrain} onClose={handleCloseModal} />}
        </div>
    );
};

export default StrainsPage;