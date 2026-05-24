import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 800);
          }, 400);
          return 100;
        }
        return p + Math.random() * 4 + 1;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  const floatHearts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 3,
    size: Math.random() * 20 + 10,
    dur: Math.random() * 3 + 4,
  }));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center z-50"
          style={{ background: 'linear-gradient(135deg, #0a0608 0%, #1a0a12 50%, #0d0a18 100%)' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Floating hearts */}
          {floatHearts.map(h => (
            <motion.div
              key={h.id}
              className="absolute text-rose-500 pointer-events-none"
              style={{ left: `${h.x}%`, fontSize: h.size, opacity: 0.3 }}
              animate={{ y: [100, -100], opacity: [0, 0.5, 0] }}
              transition={{ duration: h.dur, delay: h.delay, repeat: Infinity, ease: 'easeInOut' }}
            >
              ♥
            </motion.div>
          ))}

          {/* Stars */}
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute rounded-full bg-white pointer-events-none"
              style={{
                width: Math.random() * 3 + 1,
                height: Math.random() * 3 + 1,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{ opacity: [0.1, 0.8, 0.1] }}
              transition={{ duration: Math.random() * 3 + 1, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}

          <motion.div
            className="text-center z-10 px-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Heart icon */}
            <motion.div
              className="text-7xl mb-8"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              💝
            </motion.div>

            <motion.p
              className="font-dancing text-3xl md:text-4xl text-rose-300 mb-3"
              style={{ fontFamily: '"Dancing Script", cursive' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Preparing something special for you…
            </motion.p>

            <motion.p
              className="text-rose-500 text-lg mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              ❤️
            </motion.p>

            {/* Progress bar */}
            <div className="w-64 mx-auto">
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #be123c, #f43f5e, #f59e0b)' }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <p className="text-white/30 text-sm mt-3 font-lora">{Math.min(Math.floor(progress), 100)}%</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
