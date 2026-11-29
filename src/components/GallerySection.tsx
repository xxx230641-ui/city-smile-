import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { REAL_CLINIC_PHOTOS, TRANSLATIONS } from '../data/clinicData';
import { Language } from '../utils/booking';

interface GallerySectionProps {
  lang: Language;
}

export function GallerySection({ lang }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const t = TRANSLATIONS[lang].gallery;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % REAL_CLINIC_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + REAL_CLINIC_PHOTOS.length) % REAL_CLINIC_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? REAL_CLINIC_PHOTOS[activeIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-20 py-16 sm:py-24 bg-white">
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

        {/* Asymmetric 3-Photo + 1 Organized Upcoming Slot Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {REAL_CLINIC_PHOTOS.map((photo, index) => {
            const spanClass =
              index === 0
                ? 'md:col-span-7 h-[320px] sm:h-[380px]'
                : index === 1
                  ? 'md:col-span-5 h-[320px] sm:h-[380px]'
                  : 'md:col-span-7 h-[300px] sm:h-[340px]';
            const objectPos =
              photo.id === 'treatment-room' ? 'object-[50%_38%]' : 'object-center';

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={spanClass}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${photo.title[lang]} - ${t.expandHint}`}
                  className="relative w-full h-full rounded-3xl overflow-hidden border border-[#DCE7D8] bg-[#F4F9F2] group text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B048]"
                >
                  <img
                    src={photo.src}
                    alt={photo.title[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${objectPos} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#163B27]/85 via-[#163B27]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                  />
                  <div className="absolute top-4 end-4 w-10 h-10 rounded-xl bg-white/95 text-[#163B27] flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:bg-[#F2B048] group-hover:text-[#163B27] transition-all duration-200">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs font-medium text-white/80 mb-1">{photo.area[lang]}</p>
                    <h3 className="text-lg sm:text-xl font-bold">{photo.title[lang]}</h3>
                    <p className="text-xs sm:text-sm text-white/85 mt-1 line-clamp-2">
                      {photo.caption[lang]}
                    </p>
                  </div>
                </button>
              </motion.div>
            );
          })}

          {/* Organized Upcoming Real Photo Slot (No Fake/Stock/AI Images) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 h-[300px] sm:h-[340px] rounded-3xl border border-dashed border-[#BDD3B4] bg-[#F4F9F2] p-8 flex flex-col items-center justify-center text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#DCE7D8] flex items-center justify-center text-[#6B9615] mb-4">
              <Camera className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#163B27] mb-2">
              {t.upcomingTitle}
            </h3>
            <p className="text-sm text-[#466354] leading-relaxed max-w-xs">{t.upcomingDesc}</p>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title[lang]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#0B2317]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#DCE7D8]"
            >
              <div className="relative bg-[#0F2C1E] h-[55vh] sm:h-[68vh] flex items-center justify-center">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label={t.closeModal}
                  className="absolute top-4 end-4 w-11 h-11 rounded-xl bg-white/95 text-[#163B27] hover:bg-[#F2B048] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + REAL_CLINIC_PHOTOS.length) %
                        REAL_CLINIC_PHOTOS.length
                    )
                  }
                  aria-label={t.prevPhoto}
                  className="absolute start-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-white/95 text-[#163B27] hover:bg-[#F2B048] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? (
                    <ChevronRight className="w-5 h-5" />
                  ) : (
                    <ChevronLeft className="w-5 h-5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % REAL_CLINIC_PHOTOS.length)
                  }
                  aria-label={t.nextPhoto}
                  className="absolute end-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-white/95 text-[#163B27] hover:bg-[#F2B048] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? (
                    <ChevronLeft className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#5E8214]">{activePhoto.area[lang]}</p>
                  <h3 className="text-lg font-bold text-[#163B27]">{activePhoto.title[lang]}</h3>
                  <p className="text-sm text-[#466354]">{activePhoto.caption[lang]}</p>
                </div>
                <span className="text-xs font-bold text-[#5C7A6B] tabular-nums shrink-0">
                  {activeIndex + 1} / {REAL_CLINIC_PHOTOS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
