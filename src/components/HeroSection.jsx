import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TYPEWRITER_TEXTS = [
  'my favorite person.',
  'my greatest adventure.',
  'my home.',
  'my everything.',
];

export default function HeroSection() {
  const [textIdx, setTextIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = TYPEWRITER_TEXTS[textIdx];
    let i = 0;
    let timeout;

    if (typing) {
      const type = () => {
        if (i < current.length) {
          setDisplayed(current.slice(0, i + 1));
          i++;
          timeout = setTimeout(type, 60);
        } else {
          timeout = setTimeout(() => setTyping(false), 2000);
        }
      };
      type();
    } else {
      const erase = () => {
        if (i > 0) {
          setDisplayed(current.slice(0, i - 1));
          i--;
          timeout = setTimeout(erase, 35);
        } else {
          setTextIdx(prev => (prev + 1) % TYPEWRITER_TEXTS.length);
          setTyping(true);
        }
      };
      i = current.length;
      erase();
    }

    return () => clearTimeout(timeout);
  }, [textIdx, typing]);

  const scrollToStory = () => {
    document.getElementById('how-we-met')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0608 0%, #140a10 60%, #0f0814 100%)' }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(244,63,94,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Floating petals */}
      {Array.from({ length: 16 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-rose-400 pointer-events-none select-none"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: Math.random() * 16 + 8,
            opacity: 0.15 + Math.random() * 0.2,
          }}
          initial={{ y: -50, rotate: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [0, 360],
            x: [0, Math.sin(i) * 60],
          }}
          transition={{
            duration: 10 + Math.random() * 8,
            delay: Math.random() * 8,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          🌸
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6"
        >
          <span
            className="text-rose-400 text-sm uppercase tracking-[0.3em] font-lora"
            style={{ letterSpacing: '0.3em' }}
          >
            ✦ A Love Story ✦
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-playfair text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          Happy Anniversary,
          <br />
          <span className="text-glow gradient-text-rose italic">My Love</span>{' '}
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="inline-block"
          >
            ❤️
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="font-lora text-lg md:text-xl text-white/60 mb-4 italic"
        >
          Every moment with you became my favorite memory.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="font-dancing text-2xl md:text-3xl text-rose-300 mb-14 min-h-[2rem]"
          style={{ fontFamily: '"Dancing Script", cursive' }}
        >
          You are{' '}
          <span className="text-rose-400 text-glow">
            {displayed}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              |
            </motion.span>
          </span>
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToStory}
          className="px-10 py-4 rounded-full text-white font-lora text-lg relative overflow-hidden group"
          style={{
            background: 'linear-gradient(135deg, #be123c, #f43f5e, #be123c)',
            backgroundSize: '200% 100%',
            boxShadow: '0 0 30px rgba(244,63,94,0.5), 0 0 60px rgba(244,63,94,0.2)',
            border: '1px solid rgba(244,63,94,0.5)',
          }}
        >
          <motion.span
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, transparent, rgba(255,255,255,0.1), transparent)' }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
          Open Our Story 🌹
        </motion.button>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/30 text-xs flex flex-col items-center gap-2"
          >
            <span className="font-lora tracking-widest uppercase text-[10px]">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
