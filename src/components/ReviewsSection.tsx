import { motion } from 'motion/react';
import { ExternalLink, Star } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS, VERIFIED_REVIEW } from '../data/clinicData';
import { Language } from '../utils/booking';

interface ReviewsSectionProps {
  lang: Language;
}

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  const t = TRANSLATIONS[lang].reviews;

  return (
    <section id="reviews" className="scroll-mt-20 py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Verified Google Rating Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-bold text-[#B87414] mb-2">{t.kicker}</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#163B27] leading-snug mb-4">
              {t.title}
            </h2>
            <p className="text-base text-[#355445] leading-relaxed mb-6">{t.subtitle}</p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-extrabold text-[#163B27] tabular-nums">5.0</span>
              <span className="text-sm font-semibold text-[#5C7A6B]">{t.scoreLabel}</span>
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-[#F2B048] text-[#F2B048]"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#163B27] hover:bg-[#1E4B33] rounded-xl transition-colors"
              >
                <span>{t.viewOnMaps}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#163B27] bg-[#F4F9F2] hover:bg-[#E9F3E3] border border-[#DCE7D8] rounded-xl transition-colors"
              >
                <span>{t.writeReview}</span>
              </a>
            </div>
          </motion.div>

          {/* Authentic Google Maps Review Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <article className="rounded-3xl bg-[#F4F9F2] border border-[#DCE7D8] p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-bold text-[#5E8214]">
                  {VERIFIED_REVIEW.dateLabel[lang]}
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 fill-[#F2B048] text-[#F2B048]"
                    />
                  ))}
                </div>
              </div>

              <blockquote className="text-xl sm:text-2xl font-bold text-[#163B27] leading-relaxed mb-6">
                “{VERIFIED_REVIEW.text[lang]}”
              </blockquote>

              <div className="pt-5 border-t border-[#DCE7D8] flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#163B27]">{VERIFIED_REVIEW.author}</p>
                  <p className="text-xs text-[#5C7A6B]">Google Maps</p>
                </div>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#B87414] hover:underline"
                >
                  {lang === 'ar' ? 'المصدر: خرائط Google' : 'Source: Google Maps'}
                </a>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
