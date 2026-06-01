import { motion } from 'framer-motion';
import { MessageCircle, Globe, MapPin } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { cn } from '../lib/utils';

const WHATSAPP_NUMBER = '+966556278284';

export default function Footer() {
  const { t, lang, isRTL } = useLang();

  const navItems = [
    { label: t.nav.home, href: '#hero' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.units, href: '#units' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.location, href: '#location' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
  <footer className="relative bg-[#060606] border-t border-white/5 overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

      <div className="grid lg:grid-cols-3 gap-12 items-start">

        {/* Brand */}
<div className="flex flex-col items-end text-right max-w-[260px] ml-auto">

  <img
    src="/images/logo.png"
    alt="UMAM Realty"
    className="w-32 object-contain mb-4"
  />

  <h3 className="text-gold text-lg font-bold mb-2">
    شريك التسويق العقاري الحصري
  </h3>

  <p className="text-white/50 text-xs leading-6">
    تسويق احترافي للمشاريع العقارية
    وربط المطورين بالعملاء المستهدفين
    عبر استراتيجيات رقمية متقدمة.
  </p>

  <div className="flex items-center gap-2 mt-3">
    <MapPin size={12} className="text-gold/60" />
    <span className="text-white/40 text-xs">
      حي الرمال - الرياض
    </span>
  </div>

</div>

        {/* Quick Links */}
        <div className="text-center">
          <h4 className="text-white text-lg font-bold mb-5">
            روابط سريعة
          </h4>

          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-white/50 hover:text-gold transition-all duration-300"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="text-center">
          <h4 className="text-white text-lg font-bold mb-5">
            تواصل معنا
          </h4>

          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-all duration-300"
          >
            <MessageCircle size={16} />
            واتساب
          </motion.a>

          <div className="mt-5 text-white/60">
            +966556278284
          </div>

          <motion.a
            href="https://umam.sa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-white/40 hover:text-gold transition-all duration-300"
          >
            <Globe size={14} />
            umam.sa
          </motion.a>
        </div>

      </div>

      {/* Divider */}
      <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Bottom */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">

        <span className="text-white/25 text-sm">
          جميع الحقوق محفوظة © {new Date().getFullYear()}
        </span>

        <span className="text-gold/70 text-sm">
          London Homes
        </span>

        <span className="text-white/25 text-sm">
          Developed By NEDRO
        </span>

      </div>
    </div>
  </footer>
);
}