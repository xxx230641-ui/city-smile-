import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TRANSLATIONS, VERIFIED_SERVICES } from '../data/clinicData';
import { Language } from '../utils/booking';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceKey: string) => void;
}

export function ServicesSection({ lang, onSelectService }: ServicesSectionProps) {
  const t = TRANSLATIONS[lang].services;
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="services" className="scroll-mt-20 py-16 sm:py-24 bg-[#F4F9F2] border-y border-[#DCE7D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="text-sm font-bold text-[#B87414] mb-2">{t.kicker}</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#163B27] leading-snug mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-[#355445] leading-relaxed">{t.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VERIFIED_SERVICES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl border border-[#DCE7D8] p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#95C11F]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="text-xs font-bold tracking-wide text-[#5E8214] tabular-nums">
                    {item.number} · {item.statusNote[lang]}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#163B27] mb-3">
                  {item.title[lang]}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#466354] mb-6">
                  {item.description[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EBF2E8]">
                <button
                  type="button"
                  onClick={() => onSelectService(item.bookingKey)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#B87414] hover:text-[#163B27] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B048] rounded"
                >
                  <span>{t.bookService}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
