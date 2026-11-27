import React, { useMemo } from 'react';

/**
 * CyberBackground:
 * Renders ambient deep-sea cyber bubbles and soft luminous grid lines
 * to provide an authentic underwater submarine / cyber-aquatic atmosphere.
 */
export const CyberBackground = () => {
  // Generate deterministic background bubbles
  const bubbles = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      size: Math.floor(8 + (i * 7) % 24), // 8px to 32px
      left: `${(i * 5.7) % 96 + 2}%`,
      delay: `${(i * 1.3) % 8}s`,
      duration: `${10 + (i * 1.7) % 12}s`,
      opacity: 0.15 + ((i * 3) % 30) / 100,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Ocean Gradient Wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#051329] to-[#020b18] opacity-90" />

      {/* Cyber Grid Lines Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d408_1px,transparent_1px),linear-gradient(to_bottom,#06b6d408_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Radial Depth Light Pools */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-cyan-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[350px] bg-teal-500/10 rounded-full blur-[140px]" />

      {/* Floating Animated Bubbles */}
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full border border-cyan-400/40 bg-gradient-to-tr from-cyan-500/20 to-teal-300/30 animate-bubble"
          style={{
            width: `${b.size}px`,
            height: `${b.size}px`,
            left: b.left,
            bottom: '-40px',
            animationDelay: b.delay,
            animationDuration: b.duration,
            opacity: b.opacity,
            boxShadow: '0 0 12px rgba(6, 182, 212, 0.3)',
          }}
        />
      ))}
    </div>
  );
};
