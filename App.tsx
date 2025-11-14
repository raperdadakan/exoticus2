
import React, { useState, useCallback } from 'react';
// FIX: Correctly import Theme from './types' instead of './hooks/useTheme'
import { ThemeProvider, useTheme } from './hooks/useTheme';
import { Page, Theme, Strain } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import FacilityPage from './components/pages/FacilityPage';
import StrainsPage from './components/pages/StrainsPage';
import StoryPage from './components/pages/StoryPage';
import BrandPage from './components/pages/BrandPage';
import MerchPage from './components/pages/MerchPage';
import WhereToBuyPage from './components/pages/WhereToBuyPage';
import ContactPage from './components/pages/ContactPage';

const PageRenderer: React.FC<{ 
    currentPage: Page;
    onNavigate: (page: Page, strainId?: number) => void;
    activeStrainId: number | null;
    clearActiveStrainId: () => void;
}> = ({ currentPage, onNavigate, activeStrainId, clearActiveStrainId }) => {
  switch (currentPage) {
    case 'home':
      return <HomePage onNavigate={onNavigate} />;
    case 'facility':
      return <FacilityPage />;
    case 'strains':
      return <StrainsPage activeStrainId={activeStrainId} clearActiveStrainId={clearActiveStrainId} />;
    case 'story':
      return <StoryPage />;
    case 'brand':
      return <BrandPage />;
    case 'merchandise':
      return <MerchPage />;
    case 'where-to-buy':
      return <WhereToBuyPage />;
    case 'contact':
      return <ContactPage />;
    default:
      return <HomePage onNavigate={onNavigate} />;
  }
};

const AppContent: React.FC = () => {
  const { theme } = useTheme();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [activeStrainId, setActiveStrainId] = useState<number | null>(null);


  const handleNavigate = useCallback((page: Page, strainId?: number) => {
    setCurrentPage(page);
    setActiveStrainId(strainId || null);
    window.scrollTo(0, 0);
  }, []);

  const themeClasses: Record<Theme, string> = {
    light: 'bg-light-bg text-light-text',
    dark: 'dark bg-dark-bg text-dark-text',
    cinematic: 'cinematic bg-dark-bg text-dark-text',
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 ${themeClasses[theme]}`}>
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        <PageRenderer 
            currentPage={currentPage} 
            onNavigate={handleNavigate}
            activeStrainId={activeStrainId}
            clearActiveStrainId={() => setActiveStrainId(null)}
        />
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;