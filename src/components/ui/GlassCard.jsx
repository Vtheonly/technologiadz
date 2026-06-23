import React, { useRef, useState } from 'react';

export const GlassCard = ({ 
  children, 
  className = '', 
  hoverEffect = true,
  glowColor = 'teal'
}) => {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [lightOffset, setLightOffset] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!hoverEffect || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalized calculation vectors for physical 3D tilt
    const px = (x / rect.width) * 100;
    const py = (e.clientY - rect.top) / rect.height * 100;
    
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -6; // Max 6 degree rotation
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 6;

    setRotation({ x: rx, y: ry });
    setLightOffset({ x: px, y: py });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setLightOffset({ x: 50, y: 50 });
  };

  const glowStyles = {
    teal: "hover:border-teal-400/40 hover:shadow-[0_0_35px_rgba(0,242,254,0.12)]",
    purple: "hover:border-purple-400/40 hover:shadow-[0_0_35px_rgba(171,29,254,0.12)]"
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, shadow 0.3s',
        backgroundImage: `radial-gradient(circle at ${lightOffset.x}% ${lightOffset.y}%, rgba(255,255,255,0.04) 0%, transparent 60%)`
      }}
      className={`
        relative overflow-hidden rounded-2xl
        bg-[#090F1E]/80 backdrop-blur-md border border-slate-800/80
        p-6 md:p-8
        ${hoverEffect ? `hover:-translate-y-1 ${glowStyles[glowColor]}` : ''}
        ${className}
      `}
    >
      {/* Light accent bar at top of card */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {children}
    </div>
  );
};
