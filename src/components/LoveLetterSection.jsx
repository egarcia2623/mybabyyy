import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const LETTER_TEXT = `My Dearest Love,

There are no words in any language that could fully capture what you mean to me, but let me try.

Even though miles separate us, you have become the closest person to my heart. Since the day we met, you’ve brought warmth, comfort, and happiness into my life in ways I never expected.

Every notification from you makes my day better. Every late-night call, every message, every moment we spend together — even through a screen — means everything to me. Distance may keep us apart physically, but it has never changed how deeply I love you.

I love the way you make me smile even on my hardest days. I love hearing your voice, seeing your face, and dreaming about the day I finally get to hold you in my arms.

What we have is special because despite the distance, we continue to choose each other every single day. And if I could live this life all over again, I would still choose you, no matter how far apart we are.

You are my favorite notification, my safest place, my greatest blessing, and the love I never want to lose.

Happy Anniversary, my babyy. ❤️

With all the love I have,
Yours, always 💕`;

export default function LoveLetterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [opened, setOpened] = useState(false);

  return (
    <section
      id="letter"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0f0814 0%, #12060d 100%)' }}
    >
      {/* Warm glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(245,158,11,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-amber-400 pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.3,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}

      <div className="relative z-10 max-w-3xl mx-auto px-6 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="text-amber-400 text-xs uppercase tracking-[0.3em] font-lora">Chapter Two</span>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mt-3" style={{ fontFamily: '"Playfair Display", serif' }}>
            A Letter <span className="italic" style={{ color: '#f59e0b' }}>For You</span>
          </h2>
        </motion.div>

        {/* Envelope */}
        {!opened ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="cursor-pointer"
            onClick={() => setOpened(true)}
          >
            <motion.div
              whileHover={{ scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative mx-auto w-72 h-52 rounded-2xl flex flex-col items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(244,63,94,0.08))',
                border: '1px solid rgba(245,158,11,0.3)',
                boxShadow: '0 0 40px rgba(245,158,11,0.15), 0 0 80px rgba(244,63,94,0.08)',
              }}
            >
              {/* Envelope flap */}
              <div
                className="absolute top-0 left-0 right-0 h-28 rounded-t-2xl"
                style={{
                  background: 'linear-gradient(180deg, rgba(245,158,11,0.15), transparent)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 55%)',
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 h-28 rounded-b-2xl"
                style={{
                  background: 'rgba(245,158,11,0.06)',
                  clipPath: 'polygon(0 100%, 100% 100%, 50% 45%)',
                }}
              />
              <div className="relative z-10 text-5xl mb-3">💌</div>
              <p className="relative z-10 text-amber-300/70 text-sm font-lora">Click to open</p>

              {/* Seal */}
              <motion.div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center text-lg"
                style={{
                  background: 'linear-gradient(135deg, #be123c, #f43f5e)',
                  boxShadow: '0 0 15px rgba(244,63,94,0.5)',
                }}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ❤️
              </motion.div>
            </motion.div>

            <p className="mt-8 text-white/30 font-lora text-sm italic">A letter written from the heart…</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="relative rounded-3xl p-8 md:p-12 text-left"
            style={{
              background: 'linear-gradient(135deg, rgba(30,10,15,0.95), rgba(20,8,12,0.98))',
              border: '1px solid rgba(245,158,11,0.2)',
              boxShadow: '0 0 60px rgba(245,158,11,0.1), 0 0 120px rgba(244,63,94,0.05)',
            }}
          >
            {/* Decorative lines */}
            <div className="absolute top-6 left-8 right-8 h-px bg-gradient-to-r from-transparent via-amber-400/20 to-transparent" />
            <div className="absolute bottom-6 left-8 right-8 h-px bg-gradient-to-r from-transparent via-amber-400/20 to-transparent" />

            {/* Paper texture lines */}
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="absolute left-8 right-8 h-px"
                style={{
                  top: `${80 + i * 28}px`,
                  background: 'rgba(255,255,255,0.02)',
                }}
              />
            ))}

            <p
              className="text-amber-200/80 leading-relaxed relative z-10"
              style={{
                fontFamily: '"Dancing Script", cursive',
                fontSize: '1.15rem',
                lineHeight: '1.9',
                whiteSpace: 'pre-line',
              }}
            >
              {LETTER_TEXT}
            </p>

            <button
              onClick={() => setOpened(false)}
              className="mt-8 text-white/20 text-xs font-lora hover:text-white/40 transition-colors"
            >
              Close letter
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
