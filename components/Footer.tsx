import React from 'react';
import { Page } from '../types';

const Footer: React.FC<{ onNavigate: (page: Page) => void }> = ({ onNavigate }) => {
  const navLinks = [
    { page: 'facility', label: 'Facility' },
    { page: 'strains', label: 'Strains' },
    { page: 'story', label: 'Story' },
    { page: 'brand', label: 'Brand' },
  ];

  const supportLinks = [
    { page: 'merchandise', label: 'Merchandise' },
    { page: 'where-to-buy', label: 'Retailers' },
    { page: 'contact', label: 'Contact Us' },
  ];

  const SocialIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <a href="#" className="text-dark-text-soft hover:text-dark-accent transition-colors duration-300">
      {children}
    </a>
  );

  return (
    <footer className="bg-light-bg-secondary dark:bg-dark-bg-secondary border-t border-light-border dark:border-dark-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* ==== LOGO + DESCRIPTION ==== */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3">
              {/* GANTI SVG DENGAN GAMBAR SUPABASE  */}
              <img
                src="https://kptqqqgulipbxyhmgwbg.supabase.co/storage/v1/object/public/gambar/logo22-removebg-preview.png"
                alt="Exoticus Logo"
                className="w-12 h-12 object-contain"
              />
              <h2 className="font-display text-3xl font-bold tracking-wider text-light-text dark:text-dark-text">
                EXOTICUS
              </h2>
            </div>

            <p className="mt-4 max-w-sm text-light-text/70 dark:text-dark-text-soft">
              Pioneering the future of cannabis with unparalleled quality, innovation, and passion.
            </p>

            {/* ==== SOCIAL ICONS ==== */}
            <div className="mt-6 flex space-x-4">
              <SocialIcon>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </SocialIcon>

              <SocialIcon>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </SocialIcon>

              <SocialIcon>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.793 2.013 10.147 2 12.315 2z" clipRule="evenodd" /><path d="M12 8.35a3.65 3.65 0 100 7.3 3.65 3.65 0 000-7.3zM12 14a2 2 0 110-4 2 2 0 010 4z" /><path d="M16.5 7.5a1 1 0 100-2 1 1 0 000 2z" /></svg>
              </SocialIcon>
            </div>
          </div>

          {/* ==== COMPANY LINKS ==== */}
          <div>
            <h3 className="font-heading font-bold text-light-text dark:text-dark-text tracking-wide">Company</h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map(({ page, label }) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-light-text/70 hover:text-light-accent dark:text-dark-text-soft dark:hover:text-dark-accent transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ==== SUPPORT LINKS ==== */}
          <div>
            <h3 className="font-heading font-bold text-light-text dark:text-dark-text tracking-wide">Support</h3>
            <ul className="mt-4 space-y-3">
              {supportLinks.map(({ page, label }) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-light-text/70 hover:text-light-accent dark:text-dark-text-soft dark:hover:text-dark-accent transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ==== COPYRIGHT ==== */}
        <div className="mt-12 border-t border-light-border dark:border-dark-border pt-8 text-center text-sm text-light-text/60 dark:text-dark-text-soft">
          <p>
            &copy; {new Date().getFullYear()} EXOTICUS. All rights reserved.  
            For adults 21+. Keep out of reach of children.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
