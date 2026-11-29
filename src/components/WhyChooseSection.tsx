import { motion } from 'motion/react';
import { TRANSLATIONS, WHY_CHOOSE_ITEMS } from '../data/clinicData';
import { Language } from '../utils/booking';

interface WhyChooseSectionProps {
  lang: Language;
}

export function WhyChooseSection({ lang }: WhyChooseSectionProps) {
  const t = TRANSLATIONS[lang].whyUs;

  return (
    <section className="py-16 sm:py-24 bg-[#163B27] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <p className="text-sm font-bold text-[#F2B048] mb-2">{t.kicker}</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-snug mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-[#D5E6D0] leading-relaxed">{t.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#1E4B33] border border-white/10 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-sm font-extrabold text-[#F2B048] tabular-nums mb-4">
                  {item.number}.
                </span>
                <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-[#D5E6D0] leading-relaxed">
                  {item.description[lang]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
