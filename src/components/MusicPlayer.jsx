import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const update = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.addEventListener('timeupdate', update);
    audio.addEventListener('ended', () => { setPlaying(false); setProgress(0); });

    return () => {
      audio.removeEventListener('timeupdate', update);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => {});
      setPlaying(true);
    }
  };

  const handleProgressClick = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pct * audio.duration;
  };

  return (
    <>
      <audio ref={audioRef} src="/music/chasing-cars.mp3" preload="metadata" />

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-6 right-4 z-40 w-72"
          >
            <div
              className="rounded-2xl p-4"
              style={{
                background: 'rgba(10,6,8,0.9)',
                border: '1px solid rgba(244,63,94,0.2)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 0 40px rgba(244,63,94,0.15)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-rose-500"
                    animate={playing ? { opacity: [1, 0.3, 1] } : { opacity: 0.3 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <span className="text-white/40 text-xs font-lora uppercase tracking-widest">
                    Now Playing
                  </span>
                </div>
                <button
                  onClick={() => setVisible(false)}
                  className="text-white/20 hover:text-white/50 transition-colors text-xs"
                >
                  ✕
                </button>
              </div>

              {/* Track info */}
              <div className="mb-4">
                <p className="font-playfair text-white text-base" style={{ fontFamily: '"Playfair Display", serif' }}>
                  Chasing Cars
                </p>
                <p className="text-white/40 text-xs font-lora mt-0.5">Snow Patrol</p>
              </div>

              {/* Waveform animation */}
              <div className="flex items-end gap-1 h-6 mb-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="waveform-bar flex-1"
                    style={{
                      animationPlayState: playing ? 'running' : 'paused',
                      animationDelay: `${i * 0.1}s`,
                      opacity: playing ? 1 : 0.3,
                    }}
                  />
                ))}
              </div>

              {/* Progress bar */}
              <div
                className="w-full h-1 rounded-full cursor-pointer mb-4"
                style={{ background: 'rgba(255,255,255,0.1)' }}
                onClick={handleProgressClick}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #be123c, #f43f5e)',
                    boxShadow: '0 0 8px rgba(244,63,94,0.5)',
                  }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => {
                    if (audioRef.current) audioRef.current.currentTime = 0;
                    setProgress(0);
                  }}
                  className="text-white/30 hover:text-white/60 transition-colors text-sm"
                >
                  ⏮
                </button>

                <motion.button
                  onClick={togglePlay}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm"
                  style={{
                    background: 'linear-gradient(135deg, #be123c, #f43f5e)',
                    boxShadow: playing ? '0 0 20px rgba(244,63,94,0.6)' : 'none',
                  }}
                >
                  {playing ? '⏸' : '▶'}
                </motion.button>

                <button className="text-white/30 hover:text-white/60 transition-colors text-sm">⏭</button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Re-open button */}
      {!visible && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setVisible(true)}
          className="fixed bottom-6 right-4 z-40 w-12 h-12 rounded-full flex items-center justify-center text-lg"
          style={{
            background: 'linear-gradient(135deg, #be123c, #f43f5e)',
            boxShadow: '0 0 20px rgba(244,63,94,0.4)',
          }}
        >
          🎵
        </motion.button>
      )}
    </>
  );
}
