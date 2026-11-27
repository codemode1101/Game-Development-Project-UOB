import React, { useEffect, useRef, useState } from 'react';

/**
 * NemoBackground:
 * Finding Nemo–inspired animated deep ocean background.
 * Features:
 *  1. Looping ocean/coral reef video from free CDN
 *  2. Animated HTML5 canvas bubbles rising from the sea floor
 *  3. Caustic light shimmer overlay
 *  4. Deep ocean gradient layers
 */
export const NemoBackground = () => {
  const canvasRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Ocean Bubbles rising from the sea floor
    const bubbles = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: height + Math.random() * 200,
      r: 2 + Math.random() * 7,
      speed: 0.4 + Math.random() * 1.2,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.02 + Math.random() * 0.03,
      alpha: 0.15 + Math.random() * 0.4,
    }));

    // Caustic light patches (floating bright patches on seafloor/walls)
    const caustics = Array.from({ length: 12 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.6,
      r: 40 + Math.random() * 100,
      speed: 0.003 + Math.random() * 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // ── Caustic shimmer patches ──
      caustics.forEach((c) => {
        c.phase += c.speed;
        const alpha = 0.03 + 0.025 * Math.sin(c.phase);
        const grd = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
        grd.addColorStop(0, `rgba(100,220,255,${alpha})`);
        grd.addColorStop(1, 'rgba(0,80,150,0)');
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
        // Slowly drift
        c.x += Math.sin(c.phase * 0.7) * 0.3;
        if (c.x > width + c.r) c.x = -c.r;
        if (c.x < -c.r) c.x = width + c.r;
      });

      // ── Rising Bubbles ──
      bubbles.forEach((b) => {
        b.y -= b.speed;
        b.wobble += b.wobbleSpeed;
        const bx = b.x + Math.sin(b.wobble) * 3;

        if (b.y < -b.r * 2) {
          b.y = height + b.r;
          b.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(bx, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(150,230,255,${b.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Highlight glint inside bubble
        ctx.beginPath();
        ctx.arc(bx - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${b.alpha * 0.6})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" style={{ background: '#010d1a' }}>
      {/* 1. Looping Ocean / Coral Reef Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        onCanPlay={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1500 ${
          videoLoaded ? 'opacity-45' : 'opacity-0'
        }`}
      >
        {/* Free ocean/underwater royalty-free videos */}
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-fish-swimming-in-the-sea-15-large.mp4"
          type="video/mp4"
        />
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-turquoise-ocean-water-filmed-from-above-10-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* 2. Animated Ocean Bubbles + Caustic Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-70" />

      {/* 3. Deep Ocean gradient overlay — dark blue-to-teal depths */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(1,13,26,0.75) 0%, rgba(0,40,80,0.55) 40%, rgba(0,20,50,0.80) 100%)',
        }}
      />

      {/* 4. Coral-orange warm glow pool at the bottom */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,120,30,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* 5. Cyan bioluminescent glow at the top */}
      <div
        className="absolute top-0 left-1/4 w-[600px] h-[300px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(0,210,230,0.10) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* 6. Subtle surface light ripple at the top */}
      <div className="absolute top-0 left-0 right-0 h-32 nemo-surface-shimmer" />
    </div>
  );
};
