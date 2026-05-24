import { motion } from 'framer-motion';

const TIMELINE = [
  {
    icon: '📱',
    date: 'The Beginning',
    title: 'First Match',
    desc: 'On a quiet evening, two hearts found each other on a screen. That tiny notification would change everything.',
    color: '#f43f5e',
  },
  {
    icon: '💬',
    date: 'Day One',
    title: 'First Conversation',
    desc: 'We talked for hours without noticing time. The words flowed like we\'d known each other forever.',
    color: '#ec4899',
  },
  {
    icon: '🌙',
    date: 'Late Nights',
    title: 'Late-Night Talks',
    desc: 'The world would go quiet and we\'d still be talking — sharing dreams, fears, and midnight thoughts.',
    color: '#8b5cf6',
  },
  {
    icon: '🤝',
    date: '05,23,2024',
    title: 'We Became Official',
    desc: 'The moment we stopped pretending we were "just talking" and admitted this was love.',
    color: '#10b981',
  },

  {
    icon: '💞',
    date: 'Today',
    title: 'Our Anniversary',
    desc: 'Another year of choosing each other every single day. And I\'d choose you a thousand times more.',
    color: '#f43f5e',
  },
];

export default function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #12060d 0%, #0a0608 50%, #0f0814 100%)' }}
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-rose-400 text-xs uppercase tracking-[0.3em] font-lora">Chapter Three</span>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mt-3 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
            Our <span className="gradient-text italic">Story</span>
          </h2>
          <p className="text-white/40 font-lora italic">Every chapter written together</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-px hidden md:block"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(244,63,94,0.3), transparent)' }}
          />

          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={`flex items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Card */}
                <div className="flex-1">
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 rounded-2xl relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, rgba(${hexToRgb(item.color)},0.08), rgba(${hexToRgb(item.color)},0.03))`,
                      border: `1px solid rgba(${hexToRgb(item.color)},0.2)`,
                      boxShadow: `0 0 30px rgba(${hexToRgb(item.color)},0.08)`,
                    }}
                  >
                    {/* Shimmer */}
                    <div
                      className="absolute inset-0 opacity-5 pointer-events-none"
                      style={{ background: `radial-gradient(circle at 30% 30%, ${item.color}, transparent)` }}
                    />

                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-xs font-lora uppercase tracking-widest" style={{ color: item.color, opacity: 0.8 }}>
                        {item.date}
                      </span>
                    </div>

                    <h3
                      className="font-playfair text-xl md:text-2xl text-white mb-3"
                      style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                      {item.title}
                    </h3>
                    <p className="font-lora text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                </div>

                {/* Center dot */}
                <motion.div
                  className="hidden md:flex w-10 h-10 rounded-full items-center justify-center flex-shrink-0 text-lg"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}44, ${item.color}22)`,
                    border: `2px solid ${item.color}66`,
                    boxShadow: `0 0 20px ${item.color}44`,
                  }}
                  whileInView={{ scale: [0, 1.3, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {item.icon}
                </motion.div>

                {/* Spacer */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : '244,63,94';
}
