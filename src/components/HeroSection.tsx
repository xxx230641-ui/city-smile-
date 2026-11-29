import { motion } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, MapPin, Star } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data/clinicData';
import { Language } from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = TRANSLATIONS[lang].hero;
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F9F2] via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Value Proposition + Clear Official Logo Placement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center py-2"
          >
            <div className="mb-5 flex items-center gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-[#DCE7D8] p-2 shadow-xs shrink-0 flex items-center justify-center">
                <img
                  src={CLINIC_INFO.logoSrc}
                  alt={CLINIC_INFO.name[lang]}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <p className="text-base sm:text-lg font-extrabold text-[#163B27]">
                  {CLINIC_INFO.name[lang]}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#5E8214] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 shrink-0 text-[#B87414]" aria-hidden="true" />
                  <span>{t.kicker}</span>
                </p>
              </div>
            </div>

            <h1 className="text-[clamp(2.2rem,4vw,3.55rem)] font-extrabold leading-[1.18] tracking-tight text-[#163B27] mb-5">
              {t.headline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#355445] max-w-2xl mb-8">
              {t.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-[#163B27] bg-[#F2B048] hover:bg-[#E39E32] rounded-xl transition-all duration-150 hover:-translate-y-0.5 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163B27]"
              >
                <WhatsAppIcon className="w-6 h-6 shrink-0" />
                <span>{t.primaryCta}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#163B27] bg-white hover:bg-[#F4F9F2] border border-[#C7D9C1] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B048]"
              >
                <span>{t.secondaryCta}</span>
                <ArrowIcon className="w-4 h-4 text-[#6B9615]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Real Clinic Reception Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] rounded-3xl overflow-hidden border border-[#DCE7D8] bg-[#F4F9F2] group">
              <img
                src="/images/clinic/reception.jpg"
                alt={
                  lang === 'ar'
                    ? 'صالة الاستقبال الرئيسية في عيادة سيتي سمايل لطب الأسنان بصنعاء'
                    : 'Main reception hall inside City Smile for Dentistry in Sana’a'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_38%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#163B27]/80 via-[#163B27]/30 to-transparent pointer-events-none"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs font-medium text-white/85">{t.photoBadge}</p>
                  <p className="text-sm font-bold">{CLINIC_INFO.name[lang]}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Info Strip below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 pt-8 border-t border-[#DCE7D8] grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[#5C7A6B]">
              {TRANSLATIONS[lang].about.factLocationLabel}
            </span>
            <span className="text-sm sm:text-base font-bold text-[#163B27]">
              {CLINIC_INFO.address[lang]}
            </span>
          </div>

          <div className="flex flex-col gap-1 md:border-s md:border-[#DCE7D8] md:ps-6">
            <span className="text-xs font-semibold text-[#5C7A6B]">{t.hoursLabel}</span>
            <span className="text-sm sm:text-base font-bold text-[#163B27] tabular-nums">
              {t.hoursSummary}
            </span>
          </div>

          <div className="flex flex-col gap-1 md:border-s md:border-[#DCE7D8] md:ps-6">
            <span className="text-xs font-semibold text-[#5C7A6B]">Google Maps</span>
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#163B27] hover:text-[#B87414] transition-colors"
            >
              <Star className="w-4 h-4 fill-[#F2B048] text-[#F2B048]" aria-hidden="true" />
              <span className="tabular-nums">{t.ratingSummary}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
