import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'How We Met', href: '#how-we-met' },
  { label: 'Letter', href: '#letter' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why You', href: '#love-reasons' },
  { label: 'Surprise', href: '#surprise' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-30 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10,6,8,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(244,63,94,0.1)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.span
          className="text-rose-400 font-dancing text-xl"
          style={{ fontFamily: '"Dancing Script", cursive' }}
          whileHover={{ scale: 1.05 }}
        >
          ❤️ Our Story
        </motion.span>

        {/* Desktop */}
        <div className="hidden md:flex gap-8">
          {NAV_ITEMS.map(item => (
            <button
              key={item.label}
              onClick={() => scrollTo(item.href)}
              className="text-white/40 hover:text-rose-300 transition-colors text-sm font-lora"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white/60 hover:text-white transition-colors"
          onClick={() => setOpen(o => !o)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(10,6,8,0.95)', borderBottom: '1px solid rgba(244,63,94,0.1)' }}
          >
            <div className="px-6 py-4 space-y-3">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="block w-full text-left text-white/50 hover:text-rose-300 transition-colors font-lora py-2"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
