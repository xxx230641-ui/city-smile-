export type Language = 'ar' | 'en';

export interface BookingFormValues {
  fullName: string;
  phone: string;
  service: string;
  preferredDate: string;
  notes: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  preferredDate?: string;
}

export const CLINIC_WHATSAPP_NUMBER = '967780250505';

const SERVICE_LABELS: Record<string, { ar: string; en: string }> = {
  consultation: {
    ar: 'كشف واستشارة طب الأسنان',
    en: 'Dental Checkup & Consultation',
  },
  oral_dental_care: {
    ar: 'طب وجراحة الفم والأسنان',
    en: 'Oral & Dental Medicine & Surgery',
  },
  treatment_plan: {
    ar: 'استفسار عن خطة علاجية',
    en: 'Treatment Plan Inquiry',
  },
  followup: {
    ar: 'متابعة موعد سابق',
    en: 'Follow-up Appointment',
  },
  urgent: {
    ar: 'حالة طارئة / ألم أسنان',
    en: 'Urgent Dental Pain / Inquiry',
  },
};

export function normalizePhoneDigits(raw: string): string {
  // Convert Arabic-Indic digits (٠-٩) to ASCII digits first
  const ascii = raw.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  return ascii.replace(/[^\d+]/g, '');
}

export function isValidPhoneNumber(raw: string): boolean {
  const normalized = normalizePhoneDigits(raw).replace(/^\+/, '');
  // Accept standard Yemeni local numbers (7 digits landline / 9 digits mobile starting with 7) or international (8-15 digits)
  return /^\d{7,15}$/.test(normalized);
}

export function validateBookingForm(
  values: BookingFormValues,
  lang: Language,
  todayIso: string = new Date().toISOString().slice(0, 10)
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedPhone = values.phone.trim();

  if (trimmedName.length < 2) {
    errors.fullName =
      lang === 'ar'
        ? 'يرجى إدخال الاسم الكامل (حرفان على الأقل).'
        : 'Please enter your full name (at least 2 characters).';
  }

  if (!trimmedPhone) {
    errors.phone =
      lang === 'ar' ? 'يرجى إدخال رقم الهاتف للتواصل.' : 'Please enter your contact phone number.';
  } else if (!isValidPhoneNumber(trimmedPhone)) {
    errors.phone =
      lang === 'ar'
        ? 'رقم الهاتف غير صحيح. أدخل 7 إلى 15 رقماً.'
        : 'Invalid phone number. Please enter 7 to 15 digits.';
  }

  if (!values.service) {
    errors.service =
      lang === 'ar' ? 'يرجى اختيار نوع الموعد أو الخدمة.' : 'Please select a service or visit type.';
  }

  if (values.preferredDate && values.preferredDate < todayIso) {
    errors.preferredDate =
      lang === 'ar'
        ? 'يرجى اختيار تاريخ اليوم أو تاريخ قادم.'
        : 'Please select today or an upcoming date.';
  }

  return errors;
}

export function getServiceDisplayLabel(serviceKey: string, lang: Language): string {
  return SERVICE_LABELS[serviceKey]?.[lang] ?? serviceKey;
}

export function buildWhatsAppBookingUrl(values: BookingFormValues, lang: Language): string {
  const serviceLabel = getServiceDisplayLabel(values.service, lang);
  const dateText = values.preferredDate.trim()
    ? values.preferredDate.trim()
    : lang === 'ar'
      ? 'حسب المواعيد المتاحة'
      : 'First available slot';
  const notesText = values.notes.trim()
    ? values.notes.trim()
    : lang === 'ar'
      ? 'لا توجد ملاحظات إضافية'
      : 'No additional notes';

  const message =
    lang === 'ar'
      ? [
          'مرحباً عيادة سيتي سمايل لطب الأسنان، أرغب في حجز موعد:',
          `• الاسم: ${values.fullName.trim()}`,
          `• رقم الهاتف: ${normalizePhoneDigits(values.phone)}`,
          `• الخدمة المطلوبة: ${serviceLabel}`,
          `• التاريخ المفضل: ${dateText}`,
          `• ملاحظات إضافية: ${notesText}`,
        ].join('\n')
      : [
          'Hello City Smile for Dentistry, I would like to request an appointment:',
          `• Name: ${values.fullName.trim()}`,
          `• Phone: ${normalizePhoneDigits(values.phone)}`,
          `• Requested Service: ${serviceLabel}`,
          `• Preferred Date: ${dateText}`,
          `• Additional Notes: ${notesText}`,
        ].join('\n');

  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
