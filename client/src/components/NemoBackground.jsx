import React, { useEffect, useRef, useState } from 'react';

/**
 * NemoBackground:
 * Vibrant Finding Nemo Poster–inspired animated tropical reef background.
 * Features:
 *  1. Sunlit tropical ocean gradient (#00b4ff -> #005fa8 -> #002347)
 *  2. Looping underwater coral reef & fish video
 *  3. Volumetric swaying sunbeams (god rays) from the ocean surface
 *  4. HTML5 Canvas with:
 *     - Animated swimming Clownfish (Nemo), Blue Tang (Dory), & reef fish schools
 *     - Rising shimmering bubbles with specular glints
 *     - Floating caustic light patches
 *  5. Swaying coral & kelp silhouettes along the bottom reef floor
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

    // 1. Rising Ocean Bubbles
    const bubbles = Array.from({ length: 75 }, () => ({
      x: Math.random() * width,
      y: height + Math.random() * 250,
      r: 2 + Math.random() * 8,
      speed: 0.5 + Math.random() * 1.4,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.02 + Math.random() * 0.035,
      alpha: 0.2 + Math.random() * 0.45,
    }));

    // 2. Caustic Shimmer Patches
    const caustics = Array.from({ length: 14 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.55,
      r: 50 + Math.random() * 120,
      speed: 0.004 + Math.random() * 0.006,
      phase: Math.random() * Math.PI * 2,
    }));

    // 3. Swimming Reef Fish (Nemo clownfish, Dory blue tang, and tropical reef fish)
    const fishTypes = ['clown', 'dory', 'yellow', 'school'];
    const swimmers = Array.from({ length: 16 }, (_, idx) => {
      const type = fishTypes[idx % fishTypes.length];
      const dir = Math.random() > 0.5 ? 1 : -1;
      return {
        type,
        x: Math.random() * width,
        y: 80 + Math.random() * (height - 180),
        size: type === 'school' ? 8 + Math.random() * 6 : 16 + Math.random() * 14,
        speed: (0.45 + Math.random() * 0.9) * dir,
        dir,
        phase: Math.random() * Math.PI * 2,
        bobAmp: 6 + Math.random() * 10,
      };
    });

    // 4. Drifting Bioluminescent Jellyfish
    const jellies = Array.from({ length: 5 }, () => ({
      x: Math.random() * width,
      y: height + Math.random() * 300,
      r: 12 + Math.random() * 14,
      speed: 0.25 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      color: ['#f472b6', '#38bdf8', '#c084fc', '#2dd4bf'][Math.floor(Math.random() * 4)],
    }));

    // 5. Interactive Cursor Bubble Trail
    const cursorBubbles = [];
    const handleMouseMove = (e) => {
      if (Math.random() > 0.45) return;
      cursorBubbles.push({
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        r: 2 + Math.random() * 4.5,
        vy: -0.9 - Math.random() * 1.2,
        vx: (Math.random() - 0.5) * 0.6,
        alpha: 0.75,
      });
      if (cursorBubbles.length > 45) cursorBubbles.shift();
    };
    window.addEventListener('mousemove', handleMouseMove);

    const drawJellyfish = (j, t) => {
      const pulse = Math.sin(t * 0.004 + j.phase);
      const bellW = j.r * (1 + pulse * 0.12);
      const bellH = j.r * 0.72 * (1 - pulse * 0.1);
      const xPos = j.x + Math.sin(t * 0.0012 + j.phase) * 18;

      ctx.save();
      ctx.translate(xPos, j.y);
      ctx.globalAlpha = 0.36;

      // Tentacles
      ctx.strokeStyle = j.color;
      ctx.lineWidth = 1.4;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * (bellW * 0.28), 0);
        const wave = Math.sin(t * 0.005 + j.phase + i) * 6;
        ctx.quadraticCurveTo(i * (bellW * 0.28) + wave, j.r * 0.8, i * (bellW * 0.25) - wave, j.r * 1.6);
        ctx.stroke();
      }

      // Bell
      ctx.beginPath();
      ctx.arc(0, 0, bellW, Math.PI, 0);
      ctx.quadraticCurveTo(bellW, bellH * 0.35, 0, bellH * 0.2);
      ctx.quadraticCurveTo(-bellW, bellH * 0.35, -bellW, 0);
      ctx.fillStyle = j.color;
      ctx.fill();
      ctx.restore();
    };

    const drawFish = (f, t) => {
      const yPos = f.y + Math.sin(t * 0.002 + f.phase) * f.bobAmp;
      const tailWag = Math.sin(t * 0.012 + f.phase) * 0.28;

      ctx.save();
      ctx.translate(f.x, yPos);
      ctx.scale(f.dir, 1);
      ctx.globalAlpha = f.type === 'school' ? 0.35 : 0.62;

      const s = f.size;

      // Tail fin
      ctx.save();
      ctx.translate(-s * 0.9, 0);
      ctx.rotate(tailWag);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-s * 0.65, -s * 0.45);
      ctx.lineTo(-s * 0.65, s * 0.45);
      ctx.closePath();
      if (f.type === 'clown') ctx.fillStyle = '#ff5a1f';
      else if (f.type === 'dory') ctx.fillStyle = '#ffd500'; // Dory's iconic yellow tail
      else if (f.type === 'yellow') ctx.fillStyle = '#fbbf24';
      else ctx.fillStyle = '#7dd3fc';
      ctx.fill();
      ctx.restore();

      // Body
      ctx.beginPath();
      ctx.ellipse(0, 0, s, s * 0.56, 0, 0, Math.PI * 2);
      if (f.type === 'clown') ctx.fillStyle = '#ff5a1f';
      else if (f.type === 'dory') ctx.fillStyle = '#0055ff';
      else if (f.type === 'yellow') ctx.fillStyle = '#ffd500';
      else ctx.fillStyle = '#38bdf8';
      ctx.fill();

      // Stripes for Clownfish (Nemo)
      if (f.type === 'clown') {
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.beginPath();
        ctx.ellipse(s * 0.2, 0, s * 0.14, s * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-s * 0.35, 0, s * 0.11, s * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Black stripe accent for Dory
      if (f.type === 'dory') {
        ctx.fillStyle = 'rgba(10, 20, 45, 0.75)';
        ctx.beginPath();
        ctx.ellipse(-s * 0.1, -s * 0.1, s * 0.45, s * 0.16, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Eye
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s * 0.55, -s * 0.12, s * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.arc(s * 0.59, -s * 0.12, s * 0.07, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const render = (t) => {
      ctx.clearRect(0, 0, width, height);

      // Caustic shimmer patches
      caustics.forEach((c) => {
        c.phase += c.speed;
        const alpha = 0.05 + 0.04 * Math.sin(c.phase);
        const grd = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
        grd.addColorStop(0, `rgba(186, 230, 253, ${alpha})`);
        grd.addColorStop(1, 'rgba(0, 140, 255, 0)');
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
        c.x += Math.sin(c.phase * 0.7) * 0.35;
        if (c.x > width + c.r) c.x = -c.r;
        if (c.x < -c.r) c.x = width + c.r;
      });

      // Swimming Fish
      swimmers.forEach((f) => {
        f.x += f.speed;
        if (f.dir === 1 && f.x > width + 80) f.x = -80;
        if (f.dir === -1 && f.x < -80) f.x = width + 80;
        drawFish(f, t || 0);
      });

      // Rising Bubbles
      bubbles.forEach((b) => {
        b.y -= b.speed;
        b.wobble += b.wobbleSpeed;
        const bx = b.x + Math.sin(b.wobble) * 3.5;

        if (b.y < -b.r * 2) {
          b.y = height + b.r;
          b.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(bx, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(224, 248, 255, ${b.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(bx - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * 0.85})`;
        ctx.fill();
      });

      // Drifting Bioluminescent Jellyfish
      jellies.forEach((j) => {
        j.y -= j.speed;
        if (j.y < -j.r * 3) {
          j.y = height + j.r * 2;
          j.x = Math.random() * width;
        }
        drawJellyfish(j, t || 0);
      });

      // Interactive Cursor Bubble Trail
      for (let i = cursorBubbles.length - 1; i >= 0; i--) {
        const cb = cursorBubbles[i];
        cb.x += cb.vx;
        cb.y += cb.vy;
        cb.alpha -= 0.015;
        if (cb.alpha <= 0) {
          cursorBubbles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(cb.x, cb.y, cb.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(186, 230, 253, ${cb.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0099f7 0%, #0066b8 38%, #003566 75%, #001836 100%)',
      }}
    >
      {/* 1. Looping Ocean / Coral Reef Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        onCanPlay={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 mix-blend-screen ${
          videoLoaded ? 'opacity-40' : 'opacity-0'
        }`}
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-fish-swimming-in-the-sea-15-large.mp4"
          type="video/mp4"
        />
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-turquoise-ocean-water-filmed-from-above-10-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* 2. Volumetric Sunbeams (God Rays) streaming from water surface */}
      <div className="absolute inset-0 overflow-hidden opacity-65">
        <div
          className="sunbeam-ray absolute -top-24 left-[8%] w-44 h-[90vh]"
          style={{
            background: 'linear-gradient(180deg, rgba(186,230,253,0.45) 0%, rgba(56,189,248,0.08) 60%, transparent 100%)',
            filter: 'blur(18px)',
          }}
        />
        <div
          className="sunbeam-ray absolute -top-24 left-[36%] w-64 h-[95vh]"
          style={{
            background: 'linear-gradient(180deg, rgba(224,242,254,0.4) 0%, rgba(56,189,248,0.06) 65%, transparent 100%)',
            filter: 'blur(22px)',
            animationDelay: '-2.3s',
          }}
        />
        <div
          className="sunbeam-ray absolute -top-24 left-[68%] w-52 h-[88vh]"
          style={{
            background: 'linear-gradient(180deg, rgba(186,230,253,0.38) 0%, rgba(56,189,248,0.05) 60%, transparent 100%)',
            filter: 'blur(20px)',
            animationDelay: '-4.5s',
          }}
        />
      </div>

      {/* 3. Animated Fish, Bubbles & Caustics Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />

      {/* 4. Readability Vignette so UI text stays crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(0,45,95,0.22) 0%, rgba(0,22,52,0.68) 100%)',
        }}
      />

      {/* 5. Swaying Coral & Kelp Silhouettes along the sea floor (like the poster) */}
      <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-between opacity-35 overflow-hidden">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="w-full h-full animate-coral-sway">
          <path
            d="M0,160 L0,110 Q40,60 75,115 T150,105 Q190,45 230,110 T320,120 Q370,50 410,115 T510,125 Q560,70 610,115 T720,120 Q780,55 830,110 T950,125 Q1020,65 1070,115 T1190,110 Q1260,50 1310,115 T1440,105 L1440,160 Z"
            fill="url(#coralGrad)"
          />
          <defs>
            <linearGradient id="coralGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6d28d9" />
              <stop offset="30%" stopColor="#be185d" />
              <stop offset="60%" stopColor="#0284c7" />
              <stop offset="85%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 6. Surface water shimmer */}
      <div className="absolute top-0 left-0 right-0 h-28 nemo-surface-shimmer" />
    </div>
  );
};
