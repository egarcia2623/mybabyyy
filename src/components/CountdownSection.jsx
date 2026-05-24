import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Set your anniversary date here
const ANNIVERSARY_DATE = new Date('2024-05-23T00:00:00'); // Change this to your actual anniversary

function getNextAnniversary() {
  const now = new Date();
  const current = new Date(ANNIVERSARY_DATE);
  current.setFullYear(now.getFullYear());
  if (current <= now) {
    current.setFullYear(now.getFullYear() + 1);
  }
  return current;
}

function getTimeLeft() {
  const now = new Date();
  const target = getNextAnniversary();
  const diff = target - now;

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

function CountUnit({ value, label }) {
  return (
    <motion.div
      className="flex flex-col items-center"
      whileHover={{ scale: 1.05 }}
    >
      <div
        className="relative w-20 h-20 md:w-28 md:h-28 rounded-2xl flex items-center justify-center mb-3 overflow-hidden"
        style={{
          background: 'rgba(244,63,94,0.06)',
          border: '1px solid rgba(244,63,94,0.2)',
          boxShadow: '0 0 30px rgba(244,63,94,0.1)',
        }}
      >
        {/* Glow */}
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: 'radial-gradient(circle at 50% 0%, rgba(244,63,94,0.8), transparent 70%)' }}
        />

        <motion.span
          key={value}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="font-playfair text-3xl md:text-4xl text-white relative z-10"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          {String(value).padStart(2, '0')}
        </motion.span>
      </div>

      <span className="text-white/40 text-xs uppercase tracking-widest font-lora">{label}</span>
    </motion.div>
  );
}

export default function CountdownSection() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="countdown"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #12060d 0%, #0a0608 100%)' }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(244,63,94,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="text-rose-400 text-xs uppercase tracking-[0.3em] font-lora">Chapter Six</span>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mt-3 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
            Until We <span className="gradient-text italic">Celebrate</span> Again
          </h2>
          <p className="text-white/40 font-lora italic">Counting every moment until our next anniversary</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center gap-4 md:gap-8 flex-wrap"
        >
          <CountUnit value={time.days} label="Days" />
          <div className="flex items-center justify-center pb-8">
            <motion.span
              className="text-rose-500 text-4xl"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              :
            </motion.span>
          </div>
          <CountUnit value={time.hours} label="Hours" />
          <div className="flex items-center justify-center pb-8">
            <motion.span
              className="text-rose-500 text-4xl"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              :
            </motion.span>
          </div>
          <CountUnit value={time.minutes} label="Minutes" />
          <div className="flex items-center justify-center pb-8">
            <motion.span
              className="text-rose-500 text-4xl"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              :
            </motion.span>
          </div>
          <CountUnit value={time.seconds} label="Seconds" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 font-dancing text-2xl text-rose-300/60"
          style={{ fontFamily: '"Dancing Script", cursive' }}
        >
          Every second with you is worth a thousand lifetimes 💕
        </motion.p>
      </div>
    </section>
  );
}
