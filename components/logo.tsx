import React from 'react';
import Image from 'next/image';
import logoImage from '../public/logo.png';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <Image 
        src={logoImage} 
        alt="Clínica Cedro" 
        className="h-6 w-auto object-contain"
        priority
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
