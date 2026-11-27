import React, { useEffect, useRef } from 'react';

/**
 * CursorEffect:
 * Attractive bioluminescent ocean cursor follower & sparkling stardust/bubble trail.
 * Renders a smooth-interpolated glowing coral/cyan halo, inner precision dot,
 * and floating iridescent particles + click ripples on pointer movement.
 */
export const CursorEffect = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = { x: width / 2, y: height / 2, active: false };
    const ring = { x: width / 2, y: height / 2 };
    const particles = [];
    const ripples = [];

    const colors = ['#ff6b35', '#00d4e8', '#ffd500', '#38bdf8', '#ffffff'];

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      // Spawn 2 shimmering ocean sparks per move
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -0.6 - Math.random() * 1.4,
          r: 1.5 + Math.random() * 3.5,
          alpha: 0.9,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      if (particles.length > 75) particles.splice(0, particles.length - 75);
    };

    const onMouseDown = (e) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        r: 4,
        alpha: 0.85,
        color: '#00d4e8',
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);

    let animId;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth spring-lag interpolation for outer halo
      ring.x += (mouse.x - ring.x) * 0.18;
      ring.y += (mouse.y - ring.y) * 0.18;

      if (mouse.active) {
        // Soft bioluminescent aura around cursor
        const glow = ctx.createRadialGradient(ring.x, ring.y, 0, ring.x, ring.y, 38);
        glow.addColorStop(0, 'rgba(0, 212, 232, 0.24)');
        glow.addColorStop(0.5, 'rgba(255, 107, 53, 0.12)');
        glow.addColorStop(1, 'rgba(0, 212, 232, 0)');
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, 38, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Outer glass ring
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, 16, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner coral-orange core dot
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ff6b35';
        ctx.fill();
      }

      // Click water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.6;
        rp.alpha -= 0.025;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 212, 232, ${rp.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Floating glowing stardust/bubble particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.022;
        p.r *= 0.985;
        if (p.alpha <= 0 || p.r < 0.4) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      aria-hidden="true"
    />
  );
};
