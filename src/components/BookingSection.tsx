import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO, TRANSLATIONS } from '../data/clinicData';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  BookingFormValues,
  BookingValidationErrors,
  buildWhatsAppBookingUrl,
  getServiceDisplayLabel,
  Language,
  validateBookingForm,
} from '../utils/booking';

interface BookingSectionProps {
  lang: Language;
  preselectedService: string;
}

const SERVICE_OPTIONS = [
  'consultation',
  'oral_dental_care',
  'treatment_plan',
  'followup',
  'urgent',
] as const;

export function BookingSection({ lang, preselectedService }: BookingSectionProps) {
  const t = TRANSLATIONS[lang].booking;
  const todayIso = new Date().toISOString().slice(0, 10);

  const [values, setValues] = useState<BookingFormValues>({
    fullName: '',
    phone: '',
    service: preselectedService || '',
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmittedUrl(null);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(values, lang, todayIso);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const url = buildWhatsAppBookingUrl(values, lang);
    setSubmittedUrl(url);
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      phone: '',
      service: '',
      preferredDate: '',
      notes: '',
    });
    setErrors({});
    setSubmittedUrl(null);
  };

  return (
    <section id="booking" className="scroll-mt-20 py-16 sm:py-24 bg-[#F4F9F2] border-y border-[#DCE7D8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-sm font-bold text-[#B87414] mb-2">{t.kicker}</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#163B27] leading-snug mb-4">
            {t.title}
          </h2>
          <p className="text-base text-[#355445] leading-relaxed">{t.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-3xl border border-[#DCE7D8] p-6 sm:p-10 shadow-xs"
        >
          {submittedUrl ? (
            <div className="text-center py-4" role="status" aria-live="polite">
              <div className="w-14 h-14 rounded-2xl bg-[#E9F3E3] text-[#5E8214] flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#163B27] mb-2">
                {t.confirmedTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#466354] max-w-lg mx-auto mb-6">
                {t.confirmedDesc}
              </p>

              <div className="max-w-md mx-auto bg-[#F4F9F2] border border-[#DCE7D8] rounded-2xl p-4 text-start text-sm text-[#163B27] space-y-1.5 mb-7">
                <p>
                  <span className="font-semibold text-[#5C7A6B]">
                    {lang === 'ar' ? 'الاسم: ' : 'Name: '}
                  </span>
                  <span className="font-bold">{values.fullName}</span>
                </p>
                <p>
                  <span className="font-semibold text-[#5C7A6B]">
                    {lang === 'ar' ? 'الهاتف: ' : 'Phone: '}
                  </span>
                  <span className="font-bold tabular-nums" dir="ltr">
                    {values.phone}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-[#5C7A6B]">
                    {lang === 'ar' ? 'الخدمة: ' : 'Service: '}
                  </span>
                  <span className="font-bold">
                    {getServiceDisplayLabel(values.service, lang)}
                  </span>
                </p>
                {values.preferredDate && (
                  <p>
                    <span className="font-semibold text-[#5C7A6B]">
                      {lang === 'ar' ? 'التاريخ: ' : 'Date: '}
                    </span>
                    <span className="font-bold tabular-nums">{values.preferredDate}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors"
                >
                  <WhatsAppIcon className="w-6 h-6 shrink-0" />
                  <span>{t.openWhatsAppAgain}</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#163B27] bg-[#F4F9F2] hover:bg-[#E9F3E3] border border-[#DCE7D8] rounded-xl transition-colors cursor-pointer"
                >
                  {t.resetForm}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-bold text-[#163B27] mb-2"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder={t.namePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full px-4 py-3 text-base text-[#163B27] bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-red-600 focus:ring-red-200'
                        : 'border-[#C7D9C1] focus:border-[#6B9615] focus:ring-[#95C11F]/25'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-red-700 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-bold text-[#163B27] mb-2"
                  >
                    {t.phoneLabel}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={t.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-4 py-3 text-base text-[#163B27] bg-white rounded-xl border transition-colors tabular-nums focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-600 focus:ring-red-200'
                        : 'border-[#C7D9C1] focus:border-[#6B9615] focus:ring-[#95C11F]/25'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-red-700 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-bold text-[#163B27] mb-2"
                  >
                    {t.serviceLabel}
                  </label>
                  <select
                    id="booking-service"
                    required
                    value={values.service}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, service: e.target.value }));
                      if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className={`w-full px-4 py-3 text-base text-[#163B27] bg-white rounded-xl border transition-colors focus:outline-none focus:ring-2 ${
                      errors.service
                        ? 'border-red-600 focus:ring-red-200'
                        : 'border-[#C7D9C1] focus:border-[#6B9615] focus:ring-[#95C11F]/25'
                    }`}
                  >
                    <option value="">{t.servicePlaceholder}</option>
                    {SERVICE_OPTIONS.map((key) => (
                      <option key={key} value={key}>
                        {getServiceDisplayLabel(key, lang)}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-red-700 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-bold text-[#163B27] mb-2"
                  >
                    {t.dateLabel}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={values.preferredDate}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, preferredDate: e.target.value }));
                      if (errors.preferredDate)
                        setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                    }}
                    aria-invalid={Boolean(errors.preferredDate)}
                    className={`w-full px-4 py-3 text-base text-[#163B27] bg-white rounded-xl border transition-colors tabular-nums focus:outline-none focus:ring-2 ${
                      errors.preferredDate
                        ? 'border-red-600 focus:ring-red-200'
                        : 'border-[#C7D9C1] focus:border-[#6B9615] focus:ring-[#95C11F]/25'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-red-700 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredDate}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-bold text-[#163B27] mb-2"
                >
                  {t.notesLabel}
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={values.notes}
                  onChange={(e) => setValues((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder={t.notesPlaceholder}
                  className="w-full px-4 py-3 text-base text-[#163B27] bg-white rounded-xl border border-[#C7D9C1] focus:border-[#6B9615] focus:outline-none focus:ring-2 focus:ring-[#95C11F]/25 transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-bold text-[#163B27] bg-[#F2B048] hover:bg-[#E39E32] rounded-xl transition-all duration-150 hover:-translate-y-0.5 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163B27]"
                >
                  <WhatsAppIcon className="w-6 h-6 shrink-0" />
                  <span>{t.submitCta}</span>
                </button>

                <span className="text-xs font-medium text-[#5C7A6B] tabular-nums" dir="ltr">
                  WhatsApp: {CLINIC_INFO.phoneDisplay}
                </span>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
