import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../utils/booking';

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
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 h-12 sm:h-13 px-4 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg border border-white/20 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B048]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-bold whitespace-nowrap">
        {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
      </span>
    </motion.a>
  );
}
