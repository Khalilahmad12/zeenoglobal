
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
        setIsMobileServicesOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const services = [
    { name: 'App Development', href: '#services' },
    { name: 'Web Development', href: '#services' },
    { name: 'UI/UX Design', href: '#services' },
    { name: 'Backend & API Development', href: '#services' },
    { name: 'Cloud & DevOps', href: '#services' },
    { name: 'Database Solutions', href: '#services' },
  ];

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services', hasDropdown: true },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  // Common background classes to ensure navbar and menu match perfectly
  const navBgClass = isScrolled || isMobileMenuOpen
    ? 'bg-white dark:bg-[#0a0a0a] border-b border-black/5 dark:border-white/10'
    : 'bg-transparent';

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBgClass} ${isScrolled || isMobileMenuOpen ? 'py-3 shadow-sm' : 'py-6'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-rose-600 rounded-lg flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-rose-600/20">Z</div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Zeeno <span className="text-rose-600">Global</span>
            </span>
          </div>

          {/* Desktop Nav - Centered */}
          <div className="hidden md:flex items-center justify-center flex-grow gap-8">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group"
                onMouseEnter={() => link.hasDropdown && setIsServicesOpen(true)}
                onMouseLeave={() => link.hasDropdown && setIsServicesOpen(false)}
              >
                <a
                  href={link.href}
                  className="relative py-2 text-sm font-semibold text-slate-600 dark:text-gray-300 hover:text-rose-600 transition-colors flex items-center gap-1 group"
                >
                  {link.name}
                  {link.hasDropdown && (
                    <svg className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-rose-600 transition-all duration-300 group-hover:w-full group-hover:left-0" />
                </a>

                {/* Desktop Dropdown Menu */}
                {link.hasDropdown && (
                  <div 
                    className={`absolute left-1/2 -translate-x-1/2 mt-0 w-64 pt-4 transition-all duration-300 ${
                      isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                    }`}
                  >
                    <div className="bg-white dark:bg-[#111] border border-black/5 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden py-2">
                      {services.map((service) => (
                        <a
                          key={service.name}
                          href={service.href}
                          className="block px-6 py-3 text-sm font-medium text-slate-600 dark:text-gray-300 hover:bg-rose-50 dark:hover:bg-rose-600/10 hover:text-rose-600 transition-colors border-l-4 border-transparent hover:border-rose-600"
                        >
                          {service.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions - Theme Switcher Style refined */}
          <div className="hidden md:flex items-center gap-5 flex-shrink-0">
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-300 ${isDarkMode ? 'bg-rose-600/10 text-rose-500' : 'bg-slate-100 text-slate-600'} hover:scale-110 active:scale-95`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>

            <a
              href="#contact"
              className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all active:scale-95 shadow-lg shadow-rose-600/20"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Toggle & Theme Toggle */}
          <div className="flex items-center gap-1 md:hidden">
            <button 
              onClick={toggleTheme} 
              className={`p-2 transition-all duration-300 ${isDarkMode ? 'text-rose-500' : 'text-slate-600'}`} 
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zM2 13h2a1 1 0 100-2H2a1 1 0 100 2zm18 0h2a1 1 0 100-2h-2a1 1 0 100 2zM11 2v2a1 1 0 102 0V2a1 1 0 10-2 0zm0 18v2a1 1 0 102 0v-2a1 1 0 10-2 0zM5.99 4.576a1 1 0 10-1.414 1.414l1.414 1.415a1 1 0 101.414-1.414L5.99 4.576zm12.02 12.02a1 1 0 10-1.414 1.414l1.414 1.415a1 1 0 101.414-1.414l-1.414-1.415zM4.576 18.01a1 1 0 101.414 1.414l1.415-1.414a1 1 0 10-1.414-1.414l-1.415 1.414zm13.434-13.434a1 1 0 10-1.414-1.414l-1.414 1.414a1 1 0 101.414 1.414l1.414-1.414z" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>
            <button 
              className={`p-2 rounded-lg transition-all ${isMobileMenuOpen ? 'text-rose-600' : 'text-slate-600 dark:text-gray-300'}`} 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Container - Perfectly matches navbar background */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white dark:bg-[#0a0a0a] border-b border-black/5 dark:border-white/10 overflow-hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen ? 'max-h-[95vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-6 py-4 space-y-1 overflow-y-auto max-h-[85vh]">
          {navLinks.map((link) => (
            <div key={link.name} className="py-0.5">
              {link.hasDropdown ? (
                <div>
                  <button 
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    className="flex justify-between items-center w-full text-[15px] font-semibold text-slate-700 dark:text-gray-200 py-2.5 hover:text-rose-600 active:text-rose-600 transition-colors"
                  >
                    <span className={isMobileServicesOpen ? 'text-rose-600' : ''}>{link.name}</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180 text-rose-600' : 'text-slate-400'}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div 
                    className={`pl-4 space-y-2.5 overflow-hidden transition-all duration-300 ease-in-out ${
                      isMobileServicesOpen ? 'max-h-96 mt-1 mb-2 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    {services.map((service) => (
                      <a
                        key={service.name}
                        href={service.href}
                        className="block text-sm font-medium text-slate-500 dark:text-gray-400 py-1.5 hover:text-rose-600 active:text-rose-600 transition-colors"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          setIsMobileServicesOpen(false);
                        }}
                      >
                        {service.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  href={link.href}
                  className="block text-[15px] font-semibold text-slate-700 dark:text-gray-200 hover:text-rose-600 active:text-rose-600 transition-colors py-2.5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              )}
            </div>
          ))}
          <div className="pt-4 pb-4">
            <a
              href="#contact"
              className="block w-full bg-rose-600 text-center text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-rose-600/20 active:scale-[0.98] transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
