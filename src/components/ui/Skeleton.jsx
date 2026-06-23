import React from 'react';

export const Skeleton = ({ className = '', count = 1 }) => {
  const blocks = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="space-y-3">
      {blocks.map((b) => (
        <div 
          key={b}
          className={`
            relative overflow-hidden rounded-xl bg-slate-900/60 border border-slate-800/50 min-h-[40px]
            before:absolute before:inset-0 before:-translate-x-full
            before:bg-gradient-to-r before:from-transparent before:via-white/5 before:to-transparent
            before:animate-[shimmer_2s_infinite]
            ${className}
          `}
        />
      ))}
    </div>
  );
};
