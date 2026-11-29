import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../utils/booking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppButtonProps {
  lang: Language;
}

export function FloatingWhatsAppButton({ lang }: FloatingWhatsAppButtonProps) {
  const label =
    lang === 'ar'
      ? 'تواصل معنا عبر واتساب'
      : 'Chat with us on WhatsApp';

  return (
    <motion.a
      href={CLINIC_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 sm:gap-2.5 p-0.5 sm:ps-2 sm:pe-3.5 sm:py-1.5 rounded-full bg-white hover:bg-[#F4F9F2] text-[#163B27] shadow-lg border border-[#C7D9C1] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B048]"
    >
      <WhatsAppIcon className="w-11 h-11 sm:w-8 sm:h-8 shrink-0" />
      <span className="hidden sm:inline text-sm font-extrabold whitespace-nowrap">
        {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
      </span>
    </motion.a>
  );
}
