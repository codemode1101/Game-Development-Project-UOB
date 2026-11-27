import React, { useEffect, useRef, useState } from 'react';

/**
 * GalacticBackground:
 * Star Wars-inspired Galactic Hyperspace & Deep Space Video Background
 * Features an ambient looping space video layered with an interactive HTML5
 * Hyperspace Warp Speed starfield canvas (Millennium Falcon jump to hyperspace).
 */
export const GalacticBackground = () => {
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

    // Star Wars Hyperspace Warp Stars
    const numStars = 220;
    const stars = Array.from({ length: numStars }, () => ({
      x: (Math.random() - 0.5) * width * 2,
      y: (Math.random() - 0.5) * height * 2,
      z: Math.random() * width,
      prevZ: Math.random() * width,
      color: ['#38bdf8', '#818cf8', '#ffe81f', '#2dd4bf', '#ffffff'][
        Math.floor(Math.random() * 5)
      ],
    }));

    const speed = 6; // Hyperspace cruise velocity

    const render = () => {
      // Clear with slight trailing fade for hyperdrive streak effect
      ctx.fillStyle = 'rgba(2, 6, 23, 0.35)';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.prevZ = star.z;
        star.z -= speed;

        if (star.z <= 0) {
          star.x = (Math.random() - 0.5) * width * 2;
          star.y = (Math.random() - 0.5) * height * 2;
          star.z = width;
          star.prevZ = width;
        }

        const k = 180 / star.z;
        const px = star.x * k + cx;
        const py = star.y * k + cy;

        const pk = 180 / star.prevZ;
        const prevX = star.x * pk + cx;
        const prevY = star.y * pk + cy;

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          const alpha = Math.min(1, (1 - star.z / width) * 1.5);
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(px, py);
          ctx.strokeStyle = star.color;
          ctx.lineWidth = Math.max(0.8, (1 - star.z / width) * 2.5);
          ctx.globalAlpha = alpha;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020617]">
      {/* 1. Looping Deep Space & Starfield Ambient Video from Internet */}
      <video
        autoPlay
        loop
        muted
        playsInline
        onCanPlay={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          videoLoaded ? 'opacity-35' : 'opacity-0'
        }`}
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-flying-through-a-starfield-in-space-41547-large.mp4"
          type="video/mp4"
        />
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-traveling-through-a-wormhole-in-deep-space-41549-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* 2. Star Wars Hyperspace Warp Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* 3. Deep Space Galactic Nebula Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/90 via-[#050e26]/75 to-[#020617]/95" />

      {/* 4. Lightsaber-tinted Ambient Radial Light Pools (Blue & Gold) */}
      <div className="absolute -top-32 left-1/4 w-[600px] h-[400px] bg-cyan-600/15 rounded-full blur-[140px]" />
      <div className="absolute -bottom-32 right-1/4 w-[600px] h-[400px] bg-amber-500/10 rounded-full blur-[160px]" />

      {/* 5. Imperial Star Destroyer Grid Matrix */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf806_1px,transparent_1px),linear-gradient(to_bottom,#38bdf806_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_60%,transparent_100%)]" />
    </div>
  );
};
