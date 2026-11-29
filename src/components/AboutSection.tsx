import { motion } from 'motion/react';
import { CLINIC_INFO, TRANSLATIONS } from '../data/clinicData';
import { Language } from '../utils/booking';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = TRANSLATIONS[lang].about;

  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-24 bg-white border-t border-[#EBF2E8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Authentic Clinic Entrance Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full min-h-[340px] lg:min-h-[440px] rounded-3xl overflow-hidden border border-[#DCE7D8] bg-[#F4F9F2] group">
              <img
                src="/images/clinic/entrance.jpg"
                alt={
                  lang === 'ar'
                    ? 'مدخل عيادة سيتي سمايل لطب الأسنان في شارع الستين'
                    : 'Entrance of City Smile for Dentistry on 60 Meters Road'
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Editorial Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-bold text-[#B87414] mb-2">{t.kicker}</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#163B27] leading-snug mb-6">
              {t.title}
            </h2>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#355445] mb-8">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>

            <div className="border-t border-[#DCE7D8] divide-y divide-[#DCE7D8]">
              <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span className="text-sm font-semibold text-[#5C7A6B]">{t.factScopeLabel}</span>
                <span className="text-base font-bold text-[#163B27]">{t.factScopeValue}</span>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span className="text-sm font-semibold text-[#5C7A6B]">{t.factLocationLabel}</span>
                <span className="text-base font-bold text-[#163B27]">{t.factLocationValue}</span>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span className="text-sm font-semibold text-[#5C7A6B]">{t.factContactLabel}</span>
                <a
                  href={CLINIC_INFO.phoneHref}
                  dir="ltr"
                  className="text-base font-bold text-[#5E8214] hover:text-[#B87414] transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
