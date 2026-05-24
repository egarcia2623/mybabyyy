import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer
      className="relative py-20 overflow-hidden text-center"
      style={{ background: 'linear-gradient(180deg, #12060d 0%, #0a0608 100%)' }}
    >
      {/* Gradient line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(244,63,94,0.4), transparent)' }}
      />

      {/* Floating hearts */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-rose-500 pointer-events-none"
          style={{
            left: `${10 + i * 12}%`,
            bottom: '60%',
            fontSize: Math.random() * 16 + 8,
            opacity: 0.15,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.05, 0.2, 0.05] }}
          transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
        >
          ♥
        </motion.span>
      ))}

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="text-5xl mb-6"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ❤️
          </motion.div>

          <p
            className="text-3xl md:text-4xl text-rose-200 mb-4"
            style={{ fontFamily: '"Dancing Script", cursive' }}
          >
            Made with love for my girlfriend
          </p>

          <div
            className="w-24 h-px mx-auto mb-6"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(244,63,94,0.5), transparent)' }}
          />

          <p className="font-lora text-white/30 text-sm italic leading-relaxed">
            "If I lay here, if I just lay here,
            <br />
            would you lie with me and just forget the world?"
            <br />
            <span className="text-white/20 text-xs not-italic">— Chasing Cars, Snow Patrol</span>
          </p>

          <p className="mt-10 text-white/15 text-xs font-lora">
            With every heartbeat, yours always 💕
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
