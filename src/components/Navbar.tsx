import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data/clinicData';
import { Language } from '../utils/booking';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const navLinks = [
    { href: '#about', label: t.about },
    { href: '#services', label: t.services },
    { href: '#gallery', label: t.gallery },
    { href: '#reviews', label: t.reviews },
    { href: '#contact', label: t.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE7D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Original Clinic Logo + Single-Line Brand Name */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg sm:text-xl font-extrabold tracking-tight text-[#163B27] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B048] rounded-md"
        >
          <img
            src={CLINIC_INFO.logoSrc}
            alt={CLINIC_INFO.name[lang]}
            className="w-10 h-10 object-contain shrink-0"
          />
          <span>{CLINIC_INFO.shortName[lang]}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2A4A3A] hover:text-[#B87414] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F2B048] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B048]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.switchLangLabel}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#163B27] bg-[#F4F9F2] hover:bg-[#E9F3E3] border border-[#DCE7D8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B048]"
          >
            <Globe className="w-3.5 h-3.5 text-[#6B9615]" aria-hidden="true" />
            <span>{t.switchLang}</span>
          </button>

          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-bold text-[#163B27] bg-[#F2B048] hover:bg-[#E39E32] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163B27]"
          >
            {t.bookNow}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              lang === 'ar'
                ? mobileOpen
                  ? 'إغلاق القائمة'
                  : 'فتح القائمة'
                : mobileOpen
                  ? 'Close menu'
                  : 'Open menu'
            }
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#163B27] hover:bg-[#F4F9F2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B048]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#DCE7D8] bg-white px-4 py-5 shadow-lg"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="px-3 py-3 text-base font-semibold text-[#163B27] hover:bg-[#F4F9F2] hover:text-[#B87414] rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-[#DCE7D8] grid grid-cols-2 gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-semibold text-[#163B27] bg-[#F4F9F2] hover:bg-[#E9F3E3] border border-[#DCE7D8] rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-[#6B9615]" aria-hidden="true" />
                <span>{lang === 'ar' ? 'اتصال' : 'Call'}</span>
              </a>
              <a
                href="#booking"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center px-3 py-3 text-sm font-bold text-[#163B27] bg-[#F2B048] hover:bg-[#E39E32] rounded-lg transition-colors"
              >
                {t.bookNow}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
