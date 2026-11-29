import { motion } from 'motion/react';
import { Clock, ExternalLink, Instagram, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, OPENING_HOURS, TRANSLATIONS } from '../data/clinicData';
import { Language } from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface LocationContactSectionProps {
  lang: Language;
}

export function LocationContactSection({ lang }: LocationContactSectionProps) {
  const t = TRANSLATIONS[lang].contact;

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-24 bg-[#F4F9F2] border-t border-[#DCE7D8]">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details & Hours Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-white rounded-3xl border border-[#DCE7D8] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              {/* Address */}
              <div>
                <h3 className="text-xs font-bold text-[#5C7A6B] mb-1.5 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B87414]" aria-hidden="true" />
                  <span>{t.addressTitle}</span>
                </h3>
                <p className="text-base font-bold text-[#163B27] leading-relaxed">
                  {CLINIC_INFO.address[lang]}
                </p>
                <p className="text-xs text-[#5C7A6B] mt-1 tabular-nums" dir="ltr">
                  {CLINIC_INFO.plusCode}
                </p>
              </div>

              {/* Phone & WhatsApp */}
              <div className="pt-5 border-t border-[#EBF2E8]">
                <h3 className="text-xs font-bold text-[#5C7A6B] mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#6B9615]" aria-hidden="true" />
                  <span>{t.phoneTitle}</span>
                </h3>
                <a
                  href={CLINIC_INFO.phoneHref}
                  dir="ltr"
                  className="text-lg font-extrabold text-[#163B27] hover:text-[#B87414] transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#163B27] bg-[#F4F9F2] hover:bg-[#E9F3E3] border border-[#DCE7D8] rounded-xl transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#6B9615]" aria-hidden="true" />
                    <span>{t.callNow}</span>
                  </a>
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#163B27] bg-[#F2B048] hover:bg-[#E39E32] rounded-xl transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>{t.whatsappNow}</span>
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="pt-5 border-t border-[#EBF2E8]">
                <h3 className="text-xs font-bold text-[#5C7A6B] mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#B87414]" aria-hidden="true" />
                  <span>{t.hoursTitle}</span>
                </h3>
                <dl className="space-y-2 text-sm">
                  {OPENING_HOURS.map((row) => (
                    <div
                      key={row.day.en}
                      className="flex items-center justify-between gap-3"
                    >
                      <dt className="font-semibold text-[#163B27]">{row.day[lang]}</dt>
                      <dd
                        className={`tabular-nums font-medium ${
                          row.isClosed ? 'text-red-700' : 'text-[#466354]'
                        }`}
                      >
                        {row.hours[lang]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Instagram */}
              <div className="pt-5 border-t border-[#EBF2E8]">
                <h3 className="text-xs font-bold text-[#5C7A6B] mb-2">{t.socialTitle}</h3>
                <a
                  href={CLINIC_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#163B27] hover:text-[#B87414] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#B87414]" aria-hidden="true" />
                  <span>{t.instagramBtn}</span>
                  <span className="text-xs font-medium text-[#5C7A6B]" dir="ltr">
                    ({CLINIC_INFO.instagramHandle})
                  </span>
                </a>
              </div>
            </div>

            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-bold text-white bg-[#163B27] hover:bg-[#1E4B33] rounded-xl transition-colors"
            >
              <span>{t.directionsBtn}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Interactive Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-h-[380px] lg:min-h-[520px] rounded-3xl overflow-hidden border border-[#DCE7D8] bg-white"
          >
            <iframe
              title={
                lang === 'ar'
                  ? 'موقع عيادة سيتي سمايل لطب الأسنان على خرائط Google'
                  : 'City Smile for Dentistry Location on Google Maps'
              }
              src={`https://www.google.com/maps?q=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}&hl=${lang}&z=17&output=embed`}
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
