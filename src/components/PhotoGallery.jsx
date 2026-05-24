import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Replace these with real photos in /public/images/
// The src should match files in public/images/
const PHOTOS = [
  { src: '/images/1.jpg', caption: 'Soon', date: 'Soon' },
  { src: '/images/4.jpg', caption: 'That perfect evening we still talk about ✨', date: '2025' },
  { src: '/images/3.jpg', caption: 'When I knew you were the one 💕', date: '2025' },
  { src: '/images/1.jpg', caption: 'Soon', date: 'Soon' },
  { src: '/images/1.jpg', caption: 'Soon', date: 'Soon' },
  { src: '/images/1.jpg', caption: 'Soon ', date: 'Soon' },
  { src: '/images/1.jpg', caption: 'Soon', date: 'Soon' },
  { src: '/images/2.jpg', caption: 'Just us, and that\'s everything 💖', date: '2025' },
];

// Placeholder gradient colors for photos not yet added
const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(135deg, #be123c, #f43f5e)',
  'linear-gradient(135deg, #7c3aed, #a78bfa)',
  'linear-gradient(135deg, #f59e0b, #fbbf24)',
  'linear-gradient(135deg, #10b981, #34d399)',
  'linear-gradient(135deg, #ec4899, #f43f5e)',
  'linear-gradient(135deg, #06b6d4, #38bdf8)',
  'linear-gradient(135deg, #8b5cf6, #ec4899)',
  'linear-gradient(135deg, #f43f5e, #f59e0b)',
];

function PhotoCard({ photo, index, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      whileHover={{ y: -8, rotate: 0 }}
      className="cursor-pointer group relative"
      style={{ rotate: `${(index % 3 - 1) * 1.5}deg` }}
      onClick={() => onClick(index)}
    >
      {/* Polaroid frame */}
      <div
        className="relative p-3 pb-10 rounded-lg shadow-2xl"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          transition: 'box-shadow 0.3s',
        }}
      >
        {/* Image area */}
        <div
          className="w-full aspect-square rounded overflow-hidden"
          style={{
            background: imgError ? PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length] : '#1a0a12',
            minHeight: 160,
          }}
        >
          {!imgError ? (
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-white/60 text-sm gap-2 p-4 text-center">
              <span className="text-3xl">📷</span>
              <span className="font-lora text-xs">Add your photo here</span>
              <span className="font-lora text-[10px] text-white/30">{photo.src}</span>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-3 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'rgba(244,63,94,0.2)', backdropFilter: 'blur(2px)' }}>
            <span className="text-2xl">🔍</span>
          </div>
        </div>

        {/* Caption */}
        <div className="pt-3 px-1">
          <p
            className="text-white/60 text-xs text-center leading-relaxed"
            style={{ fontFamily: '"Dancing Script", cursive', fontSize: '0.85rem' }}
          >
            {photo.caption}
          </p>
          <p className="text-white/20 text-center text-[10px] mt-1 font-lora">{photo.date}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section
      id="gallery"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0f0814 0%, #0a0608 100%)' }}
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
          <span className="text-rose-400 text-xs uppercase tracking-[0.3em] font-lora">Chapter Four</span>
          <h2 className="font-playfair text-4xl md:text-6xl text-white mt-3 mb-4" style={{ fontFamily: '"Playfair Display", serif' }}>
            Our <span className="gradient-text italic">Memories</span>
          </h2>
          <p className="text-white/40 font-lora italic text-sm">Every photo, a piece of us</p>
          <p className="text-white/20 font-lora text-xs mt-2">
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {PHOTOS.map((photo, i) => (
            <PhotoCard key={i} photo={photo} index={i} onClick={setLightbox} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(12px)' }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="max-w-2xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-4 pb-10 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="aspect-video rounded-lg overflow-hidden bg-rose-900/20 flex items-center justify-center">
                  <img
                    src={PHOTOS[lightbox].src}
                    alt={PHOTOS[lightbox].caption}
                    className="w-full h-full object-contain"
                    onError={e => {
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = '<div class="text-white/40 font-lora text-sm text-center p-8">📷<br/>Add your photo to ' + PHOTOS[lightbox].src + '</div>';
                    }}
                  />
                </div>
                <p className="text-center mt-4 text-white/70" style={{ fontFamily: '"Dancing Script", cursive', fontSize: '1.2rem' }}>
                  {PHOTOS[lightbox].caption}
                </p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="mt-4 mx-auto block text-white/30 hover:text-white/60 transition-colors font-lora text-sm"
              >
                Close ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
