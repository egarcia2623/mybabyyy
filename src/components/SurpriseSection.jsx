import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const MESSAGES = [
  "You are the best thing that ever happened to me. 💖",
  "I fall in love with you more every single day. 🌹",
  "My life is a better story because you're in it. ✨",
  "I choose you. Every day. Always. 💕",
  "You make the ordinary feel magical. 🌙",
  "I Love You So Much Babyy 💕"
];

export default function SurpriseSection() {
  const [showMessage, setShowMessage] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  const triggerSurprise = () => {
    // Confetti burst
    const end = Date.now() + 3000;

    const fire = (particleRatio, opts) => {
      confetti({
        ...opts,
        origin: { y: 0.7 },
        particleCount: Math.floor(200 * particleRatio),
        colors: ['#f43f5e', '#fda4af', '#f59e0b', '#c4b5fd', '#fff'],
      });
    };

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    // Heart confetti
    const heartShape = confetti.shapeFromPath({
      path: 'M167 72c19,-38 74,-61 98,-1 15,39 -6,80 -32,107 -31,32 -59,63 -66,89 -7,-26 -35,-57 -66,-89 -26,-27 -47,-68 -32,-107 24,-60 79,-37 98,1z',
      matrix: [0.03, 0, 0, 0.03, -6, -6],
    });

    setTimeout(() => {
      confetti({
        shapes: [heartShape],
        colors: ['#f43f5e', '#fda4af', '#be123c'],
        particleCount: 40,
        spread: 90,
        origin: { y: 0.5 },
      });
    }, 800);

    setMsgIndex(Math.floor(Math.random() * MESSAGES.length));
    setShowMessage(true);
  };

  return (
    <section
      id="surprise"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0608 0%, #12060d 100%)' }}
    >
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="text-rose-400 text-xs uppercase tracking-[0.3em] font-lora">Chapter Seven</span>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mt-3 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
            I Have a <span className="gradient-text italic">Surprise</span>
          </h2>
          <p className="text-white/40 font-lora italic">Just for you, my love</p>
        </motion.div>

        {/* Big button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={triggerSurprise}
          className="relative px-12 py-6 rounded-full text-white text-xl font-lora overflow-hidden group"
          style={{
            background: 'linear-gradient(135deg, #be123c, #f43f5e, #f59e0b)',
            backgroundSize: '200% 100%',
            boxShadow: '0 0 50px rgba(244,63,94,0.5), 0 0 100px rgba(244,63,94,0.2)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <motion.span
            className="absolute inset-0 rounded-full"
            style={{ background: 'linear-gradient(135deg, transparent, rgba(255,255,255,0.15), transparent)' }}
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="relative z-10">Click for a Surprise 🎁</span>
        </motion.button>

        {/* Message popup */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="mt-10 p-8 rounded-3xl relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(244,63,94,0.1), rgba(245,158,11,0.06))',
                border: '1px solid rgba(244,63,94,0.3)',
                boxShadow: '0 0 60px rgba(244,63,94,0.2)',
              }}
            >
              <motion.div
                className="text-4xl mb-4"
                animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6 }}
              >
                💝
              </motion.div>

              <p
                className="text-2xl md:text-3xl text-rose-200"
                style={{ fontFamily: '"Dancing Script", cursive' }}
              >
                {MESSAGES[msgIndex]}
              </p>

              <button
                onClick={() => setShowMessage(false)}
                className="mt-6 text-white/30 text-sm font-lora hover:text-white/50 transition-colors"
              >
                Close
              </button>

              {/* Decorative hearts */}
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-rose-400 pointer-events-none"
                  style={{
                    left: `${Math.random() * 80 + 10}%`,
                    top: `${Math.random() * 80 + 10}%`,
                    fontSize: Math.random() * 16 + 8,
                    opacity: 0.2,
                  }}
                  animate={{ y: [-20, 20, -20], opacity: [0.1, 0.3, 0.1] }}
                  transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() }}
                >
                  ♥
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
