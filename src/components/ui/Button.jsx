import React, { useState } from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  type = 'button',
  disabled = false,
  className = '' 
}) => {
  const [coords, setCoords] = useState({ x: -1, y: -1 });
  const [isRippling, setIsRippling] = useState(false);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
    setIsRippling(true);
    setTimeout(() => setIsRippling(false), 500);
    
    if (onClick) {
      onClick(e);
    }
  };

  const baseStyles = "relative overflow-hidden inline-flex items-center justify-center font-bold text-xs uppercase tracking-widest transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus:ring-1 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-[#030712] rounded-full select-none transform active:scale-95 disabled:opacity-40 disabled:pointer-events-none";
  
  const variants = {
    primary: "px-7 py-3.5 bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-600 text-[#030712] hover:shadow-[0_0_20px_rgba(0,242,254,0.3)] hover:scale-[1.01] border border-teal-300/20",
    secondary: "px-7 py-3.5 bg-slate-900/80 text-slate-100 hover:text-white border border-slate-800 hover:border-slate-600 hover:bg-slate-900",
    glow: "px-7 py-3.5 bg-[#0A111F] text-teal-400 border border-teal-400/30 hover:bg-teal-400/10 hover:border-teal-400"
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {isRippling && (
        <span 
          className="absolute bg-white/20 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 animate-ping"
          style={{
            left: coords.x,
            top: coords.y,
            width: '40px',
            height: '40px'
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
};
