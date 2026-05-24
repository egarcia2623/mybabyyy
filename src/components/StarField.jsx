import { useEffect, useRef } from 'react';

export default function StarField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.005 + 0.002,
      phase: Math.random() * Math.PI * 2,
    }));

    const hearts = Array.from({ length: 8 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height + canvas.height,
      size: Math.random() * 12 + 6,
      speed: Math.random() * 0.4 + 0.2,
      alpha: Math.random() * 0.4 + 0.1,
      drift: (Math.random() - 0.5) * 0.5,
    }));

    let t = 0;

    const drawHeart = (x, y, size, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x, y - size / 3, x - size / 2, y - size * 0.8, x - size / 2, y - size * 0.5);
      ctx.bezierCurveTo(x - size / 2, y - size, x + size / 2, y - size, x + size / 2, y - size * 0.5);
      ctx.bezierCurveTo(x + size / 2, y - size * 0.8, x, y - size / 3, x, y);
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.01;

      // Stars
      stars.forEach(s => {
        const alpha = (Math.sin(t * s.speed * 100 + s.phase) + 1) / 2 * 0.8 + 0.1;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#fff';
        ctx.shadowColor = '#fda4af';
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Floating hearts
      hearts.forEach(h => {
        h.y -= h.speed;
        h.x += Math.sin(t + h.drift) * 0.3;
        if (h.y < -50) {
          h.y = canvas.height + 50;
          h.x = Math.random() * canvas.width;
        }
        drawHeart(h.x, h.y, h.size, h.alpha);
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
