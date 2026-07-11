import React from "react";
import { motion } from "framer-motion";

const WA_NUMBER = "919870208351";
const WA_MSG = encodeURIComponent(
  "Hi Kumavat Aidanram Interiors, I'd like to discuss a project."
);
const EMAIL = "aidanramk@gmail.com";

export default function FloatingActions() {
  return (
    <div
      data-testid="floating-actions"
      className="fixed z-50 right-4 md:right-6 bottom-4 md:bottom-6 flex flex-col gap-3"
    >
      <motion.a
        href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp"
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="group flex items-center gap-3 pl-4 pr-5 py-3 bg-[#25D366] text-white shadow-lg shadow-black/20 rounded-full"
      >
        <WhatsAppIcon />
        <span className="font-mono-label text-white hidden md:inline">
          WhatsApp
        </span>
      </motion.a>

      <motion.a
        href={`mailto:${EMAIL}?subject=Project%20Enquiry%20—%20Kumavat%20Aidanram`}
        data-testid="floating-email"
        aria-label="Send an Email"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.6, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="group flex items-center gap-3 pl-4 pr-5 py-3 bg-[#121212] text-[#f3f2ee] shadow-lg shadow-black/20 rounded-full"
      >
        <MailIcon />
        <span className="font-mono-label text-white hidden md:inline">
          Email
        </span>
      </motion.a>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.14 1.588 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896a11.821 11.821 0 0 0-3.48-8.45zM12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.976 1.001-3.639-.235-.375A9.845 9.845 0 0 1 2.147 11.892c.002-5.45 4.443-9.884 9.905-9.884 2.647 0 5.132 1.03 7.001 2.9a9.816 9.816 0 0 1 2.899 6.994c-.003 5.45-4.443 9.883-9.902 9.883z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="w-5 h-5"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
