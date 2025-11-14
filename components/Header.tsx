import React, { useState, useEffect } from "react";
import { Page, Theme } from "../types";
import { useTheme } from "../hooks/useTheme";

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4.225 4.225a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM15.775 4.225a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 0zM10 5a5 5 0 100 10 5 5 0 000-10zM19 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM4 10a1 1 0 01-1 1H2a1 1 0 110-2h1a1 1 0 011 1zM15.06 14.354a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 0zM4.94 14.354a1 1 0 011.414 0l.707.707a1 1 0 11-1.414 1.414l-.707-.707a1 1 0 010-1.414zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z"
      clipRule="evenodd"
    />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M5 2a1 1 0 011 1v1.586l.293-.293a1 1 0 011.414 0l.293.293V3a1 1 0 112 0v1.586l.293-.293a1 1 0 111.414 1.414l-.293.293H13a1 1 0 110 2h-1.586l.293.293a1 1 0 11-1.414 1.414l-.293-.293V11a1 1 0 11-2 0V9.414l-.293.293a1 1 0 11-1.414-1.414l.293-.293H7a1 1 0 110-2h1.586l-.293-.293a1 1 0 010-1.414l.293-.293V3a1 1 0 011-1zm12 2a1 1 0 01.967.744L18.5 7.162l-1.43.43a1 1 0 01-1.233-1.233l.43-1.43-1.416-.534a1 1 0 01.744-1.967zM18 13a1 1 0 011 1v1.586l.293-.293a1 1 0 011.414 0l.293.293V15a1 1 0 112 0v1.586l.293-.293a1 1 0 111.414 1.414l-.293.293H23a1 1 0 110 2h-1.586l.293.293a1 1 0 11-1.414 1.414l-.293-.293V21a1 1 0 11-2 0v-1.586l-.293.293a1 1 0 11-1.414-1.414l.293-.293H19a1 1 0 110-2h1.586l-.293-.293a1 1 0 010-1.414l.293-.293V13a1 1 0 011-1z"
      clipRule="evenodd"
    />
  </svg>
);

const NavLink: React.FC<{
  page: Page;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  children: React.ReactNode;
}> = ({ page, currentPage, onNavigate, children }) => {
  const isActive = page === currentPage;
  return (
    <button
      onClick={() => onNavigate(page)}
      className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 ${
        isActive
          ? "text-light-accent dark:text-dark-accent"
          : "text-light-text/70 hover:text-light-text dark:text-dark-text-soft dark:hover:text-dark-text"
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-light-accent dark:bg-dark-accent"></span>
      )}
    </button>
  );
};

const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const themes: Theme[] = ["light", "dark", "cinematic"];

  const cycleTheme = () => {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  const iconMap = {
    light: <SunIcon />,
    dark: <MoonIcon />,
    cinematic: <SparklesIcon />,
  };

  return (
    <button
      onClick={cycleTheme}
      className="p-2 rounded-full bg-light-bg-secondary dark:bg-dark-bg-secondary hover:bg-light-border dark:hover:bg-dark-border transition-all duration-300"
    >
      {iconMap[theme]}
    </button>
  );
};

const Header: React.FC<{ currentPage: Page; onNavigate: (page: Page) => void }> = ({
  currentPage,
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks: { page: Page; label: string }[] = [
    { page: "home", label: "Home" },
    { page: "facility", label: "Our Facility" },
    { page: "strains", label: "Our Strains" },
    { page: "story", label: "Our Story" },
    { page: "brand", label: "Our Brand" },
    { page: "merchandise", label: "Merchandise" },
    { page: "where-to-buy", label: "Where to Buy" },
    { page: "contact", label: "Contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-2 bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-lg shadow-lg"
          : "py-4"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* ---------- LOGO (pakai gambar dari link) ---------- */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-2xl font-bold tracking-wider text-light-text dark:text-dark-text font-display"
        >
          <img
            src="https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/logo22-removebg-preview.png"
            alt="EXOTICUS Logo"
            className="h-10 w-auto"
          />
          <span>EXOTICUS</span>
        </button>

        <nav className="hidden md:flex items-center space-x-2">
          {navLinks.map(({ page, label }) => (
            <NavLink key={page} page={page} currentPage={currentPage} onNavigate={onNavigate}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <button
            onClick={() => onNavigate("contact")}
            className="hidden md:block px-5 py-2 text-sm font-semibold rounded-full bg-light-accent text-white dark:bg-dark-accent dark:text-dark-bg transition-transform duration-300 hover:scale-105"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
