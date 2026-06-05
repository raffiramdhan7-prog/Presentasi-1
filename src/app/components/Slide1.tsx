import React from 'react';

export function Slide1() {
  const today = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());

  return (
    <div className="w-full h-full bg-[#0A1628] flex flex-col justify-between items-center px-[8cqw] py-[8cqh] text-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10cqh] left-[-10cqw] w-[40cqw] h-[40cqw] rounded-full bg-white/5 blur-3xl"></div>
      <div className="absolute bottom-[-10cqh] right-[-10cqw] w-[50cqw] h-[50cqw] rounded-full bg-[#C9A96E]/10 blur-3xl"></div>

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 w-full">
        {/* Top Logo/Wordmark */}
        <div className="mb-[8cqh]">
          <h2 className="text-[#C9A96E] text-[2.5cqw] font-bold tracking-[0.2em] uppercase">
            Nocturne Creative Studio
          </h2>
          <div className="w-[10cqw] h-[0.4cqh] bg-[#C9A96E] mx-auto mt-[2cqh] rounded-full"></div>
        </div>

        {/* Main Title Area */}
        <div className="space-y-[4cqh] max-w-[80cqw]">
          <h1 className="text-white text-[5.5cqw] font-bold leading-[1.2]">
            Proposal Pembuatan<br />Website Resmi
          </h1>
          
          <div className="inline-block border border-white/20 rounded-full px-[4cqw] py-[1.5cqh] bg-white/5 backdrop-blur-sm">
            <p className="text-[#FAFAFA] text-[2.5cqw] font-medium tracking-wide">
              Panti Asuhan 'Aisyiyah 04 Simo Boyolali
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex flex-col items-center gap-[1cqh]">
        <p className="text-[#6B7280] text-[1.8cqw] font-medium">{today}</p>
        <p className="text-[#C9A96E] text-[1.5cqw] tracking-widest uppercase opacity-80">
          Presented by Nocturne Creative Studio
        </p>
      </div>
    </div>
  );
}
