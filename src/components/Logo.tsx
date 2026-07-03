import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon';
}

export default function Logo({ className = "h-8", variant = 'full' }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {/* AMS Logo Box */}
      <div 
        className="flex items-center justify-center rounded shadow-sm h-full px-3 py-1"
        style={{ background: 'linear-gradient(to right, #D31E25, #1B3664)' }}
      >
        <span className="text-white font-serif text-2xl tracking-wide leading-none" style={{ fontFamily: '"Playfair Display", serif' }}>
          AMS
        </span>
      </div>
      
      {/* Text */}
      {variant === 'full' && (
        <div className="flex flex-col justify-center">
          <span className="text-ams-gold font-sans font-bold text-[11px] tracking-[0.25em] uppercase leading-none drop-shadow-sm">
            Travel
          </span>
        </div>
      )}
    </div>
  );
}
