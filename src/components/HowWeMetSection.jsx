import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const MESSAGES = [
  { from: 'them', text: 'Hi', delay: 0 },
  { from: 'me', text: "Hi!", delay: 1200 },
  { from: 'them', text: 'Hi', delay: 2400 },
  { from: 'me', text: "Hello", delay: 3600 },
  { from: 'them', text: 'Hello', delay: 4800 },
  { from: 'me', text: 'Bata ka hahahaha', delay: 6000 },
];

export default function HowWeMetSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [visibleMessages, setVisibleMessages] = useState([]);
  const [matched, setMatched] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;

    setTimeout(() => setMatched(true), 600);

    MESSAGES.forEach(msg => {
      setTimeout(() => {
        setTyping(true);
        setTimeout(() => {
          setTyping(false);
          setVisibleMessages(prev => [...prev, msg]);
        }, 600);
      }, msg.delay + 1500);
    });
  }, [inView]);

  return (
    <section
      id="how-we-met"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0f0814 0%, #0a0608 50%, #0f0814 100%)' }}
    >
      {/* Neon glow orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-10 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(244,63,94,0.12) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-rose-400 text-xs uppercase tracking-[0.3em] font-lora">Chapter One</span>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mt-3 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
            How We <span className="gradient-text italic">Met</span>
          </h2>
          <p className="font-lora text-white/50 text-lg italic max-w-lg mx-auto">
            "It all started with a simple match."
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Emotional text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="space-y-8"
          >
            {[
              { emoji: '📱', title: 'A Single Swipe', text: 'Who knew one swipe could change my whole life? It felt like just another evening until your profile appeared.' },
              { emoji: '💫', title: 'The Match', text: "When we matched, something felt different. I don't believe in coincidences anymore — I believe in us." },
              { emoji: '💌', title: 'From Strangers to Soulmates', text: 'We went from strangers on an app to the most important people in each other\'s lives. That still amazes me every day.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.7 }}
                className="flex gap-5 items-start p-5 rounded-2xl"
                style={{
                  background: 'rgba(244,63,94,0.05)',
                  border: '1px solid rgba(244,63,94,0.1)',
                }}
              >
                <span className="text-3xl">{item.emoji}</span>
                <div>
                  <h3 className="font-playfair text-rose-300 text-xl mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>
                    {item.title}
                  </h3>
                  <p className="font-lora text-white/50 text-sm leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Phone outer */}
              <div
                className="relative w-72 h-[580px] rounded-[3rem] overflow-hidden"
                style={{
                  background: '#0d0d0d',
                  border: '2px solid rgba(244,63,94,0.3)',
                  boxShadow: '0 0 40px rgba(244,63,94,0.2), 0 0 80px rgba(124,58,237,0.1)',
                }}
              >
                {/* Screen */}
                <div className="absolute inset-[6px] rounded-[2.5rem] overflow-hidden"
                  style={{ background: 'linear-gradient(180deg, #0f0818 0%, #0a0613 100%)' }}>

                  {/* App header */}
                  <div className="px-4 py-3 flex items-center justify-between border-b border-white/5">
                    <span className="text-white/40 text-xs">9:41 AM</span>
                    <span
                      className="text-xs font-bold"
                      style={{ color: '#f43f5e', fontFamily: '"Playfair Display", serif' }}
                    >
                      💘 LoveMatch
                    </span>
                    <span className="text-white/40 text-xs">●●●</span>
                  </div>

                  {/* Match notification */}
                  {matched && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="mx-4 my-3 p-3 rounded-xl text-center"
                      style={{
                        background: 'linear-gradient(135deg, rgba(244,63,94,0.2), rgba(124,58,237,0.2))',
                        border: '1px solid rgba(244,63,94,0.3)',
                      }}
                    >
                      <div className="text-2xl mb-1">🎉</div>
                      <p className="text-rose-300 text-xs font-bold">IT'S A MATCH!</p>
                      <p className="text-white/40 text-[10px] mt-1">You both liked each other</p>
                    </motion.div>
                  )}

                  {/* Chat area */}
                  <div className="px-3 py-2 space-y-2 h-64 overflow-hidden">
                    {visibleMessages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className="max-w-[75%] px-3 py-2 rounded-2xl text-xs"
                          style={{
                            background: msg.from === 'me'
                              ? 'linear-gradient(135deg, #be123c, #f43f5e)'
                              : 'rgba(255,255,255,0.08)',
                            color: '#fff',
                            fontFamily: '"Lora", serif',
                          }}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}

                    {/* Typing indicator */}
                    {typing && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                      >
                        <div
                          className="px-3 py-2 rounded-2xl flex gap-1 items-center"
                          style={{ background: 'rgba(255,255,255,0.08)' }}
                        >
                          {[0, 0.2, 0.4].map((d, i) => (
                            <motion.div
                              key={i}
                              className="w-1.5 h-1.5 rounded-full bg-white/60"
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 0.6, delay: d, repeat: Infinity }}
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Input bar */}
                  <div className="absolute bottom-0 left-0 right-0 px-3 py-3 border-t border-white/5"
                    style={{ background: 'rgba(10,6,8,0.9)' }}>
                    <div className="flex gap-2 items-center">
                      <div className="flex-1 px-3 py-2 rounded-full text-xs text-white/20"
                        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        Send a message…
                      </div>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                        style={{ background: 'linear-gradient(135deg, #be123c, #f43f5e)' }}>
                        ↑
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-black z-10" />

              {/* Glow rings */}
              <motion.div
                className="absolute inset-0 rounded-[3rem] pointer-events-none"
                animate={{ boxShadow: ['0 0 30px rgba(244,63,94,0.2)', '0 0 60px rgba(244,63,94,0.4)', '0 0 30px rgba(244,63,94,0.2)'] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-20 font-dancing text-3xl md:text-4xl text-rose-300 text-glow"
          style={{ fontFamily: '"Dancing Script", cursive' }}
        >
          "From strangers to soulmates — all because of one match." 💕
        </motion.p>
      </div>
    </section>
  );
}
