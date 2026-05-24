import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PASSWORD = 'perfect chaos';

export default function PasswordScreen({ onUnlock }) {
  const [value, setValue] = useState('');
  const [shake, setShake] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [hint, setHint] = useState(false);

  const handleSubmit = () => {
    if (value.toLowerCase() === PASSWORD) {
      setUnlocking(true);
      setTimeout(onUnlock, 1500);
    } else {
      setShake(true);
      setValue('');
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-40"
      style={{ background: 'linear-gradient(135deg, #0a0608 0%, #1a0a12 50%, #0d0a18 100%)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Background stars */}
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{ opacity: [0.1, 0.7, 0.1] }}
          transition={{ duration: Math.random() * 4 + 2, repeat: Infinity, delay: Math.random() * 3 }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-6 w-full max-w-md"
      >
        {unlocking ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="text-8xl mb-6">💖</div>
            <p className="text-rose-300 font-dancing text-3xl" style={{ fontFamily: '"Dancing Script", cursive' }}>
              Welcome, my love…
            </p>
          </motion.div>
        ) : (
          <>
            <motion.div
              className="text-6xl mb-6"
              animate={{ rotate: unlocking ? 0 : [0, -5, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🔒
            </motion.div>

            <h2 className="font-playfair text-3xl md:text-4xl text-white mb-3" style={{ fontFamily: '"Playfair Display", serif' }}>
              Enter Our Secret
            </h2>
            <p className="text-rose-300/70 mb-10 font-lora text-sm">
              A word only you and I would know…
            </p>

            <motion.div
              animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="relative mb-4"
            >
              <input
                type="password"
                value={value}
                onChange={e => setValue(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                placeholder="our secret word…"
                className="w-full px-6 py-4 rounded-full text-center text-white placeholder-white/20 text-lg outline-none"
                style={{
                  background: 'rgba(244,63,94,0.08)',
                  border: '1px solid rgba(244,63,94,0.3)',
                  boxShadow: shake
                    ? '0 0 30px rgba(244,63,94,0.6)'
                    : '0 0 20px rgba(244,63,94,0.2)',
                  fontFamily: '"Lora", serif',
                  backdropFilter: 'blur(12px)',
                }}
                autoFocus
              />
            </motion.div>

            <motion.button
              onClick={handleSubmit}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 rounded-full text-white font-semibold text-lg mb-6"
              style={{
                background: 'linear-gradient(135deg, #be123c, #f43f5e)',
                boxShadow: '0 0 30px rgba(244,63,94,0.4)',
                fontFamily: '"Lora", serif',
              }}
            >
              Open ❤️
            </motion.button>

            <button
              onClick={() => setHint(!hint)}
              className="text-white/30 text-sm underline underline-offset-2 hover:text-white/60 transition-colors"
            >
              Need a hint?
            </button>

            <AnimatePresence>
              {hint && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 text-rose-300/60 text-sm font-dancing"
                  style={{ fontFamily: '"Dancing Script", cursive' }}
                >
                  It's two words that describe us… 💕
                </motion.p>
              )}
            </AnimatePresence>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
