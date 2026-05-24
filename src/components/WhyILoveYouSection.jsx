import { useState } from 'react';
import { motion } from 'framer-motion';

const REASONS = [
  { emoji: '😂', front: 'Your Laugh', back: 'The way you laugh — fully, completely, without holding back — it\'s the most beautiful sound I know.' },
  { emoji: '💪', front: 'Your Strength', back: 'You face every storm with grace. Watching you overcome challenges makes me so proud of you.' },
  { emoji: '🌊', front: 'Your Heart', back: 'You love deeply and care genuinely. Your heart is the most beautiful thing about you.' },
  { emoji: '🧠', front: 'Your Mind', back: 'The way you think, dream, and see the world — I could listen to your thoughts forever.' },
  { emoji: '✨', front: 'Your Light', back: 'You walk into a room and everything gets a little brighter. You don\'t even realize it.' },
  { emoji: '🤗', front: 'Your Warmth', back: 'Your hugs feel like home. No matter how hard the day was, everything\'s okay in your arms.' },
  { emoji: '🌙', front: 'Late-Night You', back: 'The you that exists past midnight, sharing secrets and dreams — that version of you is magic.' },
  { emoji: '💬', front: 'Your Words', back: 'You always know what to say. You make me feel seen, understood, and never alone.' },
  { emoji: '🌻', front: 'Your Growth', back: 'I\'ve watched you bloom into who you were always meant to be. It\'s breathtaking.' },
  { emoji: '🔐', front: 'Your Trust', back: 'You trust me with the parts of yourself you keep hidden. That is the greatest gift I\'ve ever received.' },
  { emoji: '🎯', front: 'Your Drive', back: 'You never settle. You chase your dreams fearlessly, and it inspires me every single day.' },
  { emoji: '🦋', front: 'All Of You', back: 'Every piece of you — the messy parts, the beautiful parts, all of it. I love every version of you.' },
];

function FlipCard({ item, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="flip-card h-44 cursor-pointer"
      onClick={() => setFlipped(f => !f)}
    >
      <div className={`flip-card-inner w-full h-full relative ${flipped ? 'flipped' : ''}`}>
        {/* Front */}
        <div
          className="flip-card-front absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-4"
          style={{
            background: 'rgba(244,63,94,0.06)',
            border: '1px solid rgba(244,63,94,0.2)',
          }}
        >
          <motion.span
            className="text-4xl mb-3"
            animate={{ y: flipped ? 0 : [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: index * 0.1 }}
          >
            {item.emoji}
          </motion.span>
          <p className="font-playfair text-white text-lg text-center" style={{ fontFamily: '"Playfair Display", serif' }}>
            {item.front}
          </p>
          <p className="text-white/25 text-xs mt-2 font-lora">tap to reveal</p>
        </div>

        {/* Back */}
        <div
          className="flip-card-back absolute inset-0 rounded-2xl flex items-center justify-center p-5"
          style={{
            background: 'linear-gradient(135deg, rgba(190,18,60,0.15), rgba(244,63,94,0.08))',
            border: '1px solid rgba(244,63,94,0.3)',
            boxShadow: '0 0 30px rgba(244,63,94,0.1)',
          }}
        >
          <p
            className="text-center text-white/80 leading-relaxed"
            style={{ fontFamily: '"Dancing Script", cursive', fontSize: '0.95rem' }}
          >
            {item.back}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function WhyILoveYouSection() {
  return (
    <section
      id="love-reasons"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0608 0%, #12060d 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-rose-400 text-xs uppercase tracking-[0.3em] font-lora">Chapter Five</span>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mt-3 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
            Why I <span className="gradient-text italic">Love You</span>
          </h2>
          <p className="text-white/40 font-lora italic">Tap each card to read the reason 💕</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {REASONS.map((item, i) => (
            <FlipCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
