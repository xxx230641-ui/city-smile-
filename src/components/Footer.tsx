import { Instagram, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data/clinicData';
import { Language } from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const nav = TRANSLATIONS[lang].nav;
  const f = TRANSLATIONS[lang].footer;

  return (
    <footer className="bg-[#163B27] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Summary with Official Logo */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-4 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B048] rounded-xl"
            >
              <div className="w-20 h-20 rounded-2xl bg-white p-2 shrink-0 flex items-center justify-center shadow-xs">
                <img
                  src={CLINIC_INFO.logoSrc}
                  alt={CLINIC_INFO.name[lang]}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-extrabold text-white group-hover:text-[#F2B048] transition-colors">
                {CLINIC_INFO.name[lang]}
              </span>
            </a>
            <p className="text-sm text-[#D5E6D0] leading-relaxed max-w-sm">
              {CLINIC_INFO.address[lang]}
            </p>
          </div>

          {/* Site Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#F2B048] mb-4">{f.linksTitle}</h3>
            <ul className="space-y-2.5 text-sm text-[#D5E6D0]">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {nav.services}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  {nav.gallery}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  {nav.reviews}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-white transition-colors">
                  {nav.bookNow}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-[#F2B048] mb-4">{f.contactTitle}</h3>
            <ul className="space-y-3 text-sm text-[#D5E6D0]">
              <li>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F2B048]" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>{lang === 'ar' ? 'واتساب العيادة' : 'Clinic WhatsApp'}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#F2B048]" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#95C11F]" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'خرائط Google' : 'Google Maps'}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#A3C2A8]">
          <p>{f.rights}</p>
          <a href="#top" className="hover:text-white transition-colors font-semibold">
            {lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}
          </a>
        </div>
      </div>
    </footer>
  );
}
