import React from 'react';

export function Slide9() {
  return (
    <div className="w-full h-full bg-[#0A1628] flex flex-col items-center justify-center px-[8cqw] py-[8cqh] text-center relative overflow-hidden">
      
      {/* Decorative background lines */}
      <div className="absolute top-0 left-0 w-full h-[0.5cqh] bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent opacity-50"></div>
      <div className="absolute top-[-20cqh] left-[50%] -translate-x-1/2 w-[80cqw] h-[40cqh] bg-[#C9A96E]/5 blur-3xl rounded-full"></div>

      <div className="flex-1 flex flex-col justify-center items-center w-full z-10 max-w-[80cqw]">
        
        <h3 className="text-[#C9A96E] text-[2.5cqw] font-bold tracking-[0.2em] uppercase mb-[4cqh]">
          Terima Kasih
        </h3>
        
        <h1 className="text-white text-[5cqw] font-bold leading-[1.2] mb-[3cqh]">
          Bersama Nocturne, Wujudkan<br />Kehadiran Digital yang Bermakna
        </h1>
        
        <p className="text-[#6B7280] text-[2.2cqw] font-medium max-w-[70cqw]">
          Kami siap mendampingi Panti Asuhan 'Aisyiyah 04 Simo Boyolali dalam setiap langkah.
        </p>

        <div className="mt-[8cqh] flex flex-col gap-[1.5cqh] text-white text-[2cqw] bg-white/5 px-[6cqw] py-[3cqh] rounded-[2cqw] backdrop-blur-sm border border-white/10">
          <div className="flex items-center gap-[2cqw] justify-center">
            <span className="text-[#C9A96E] font-medium w-[12cqw] text-right">WhatsApp</span>
            <span className="text-white/30">|</span>
            <span className="w-[24cqw] text-left font-mono tracking-wide">0851-1322-187</span>
          </div>
          <div className="flex items-center gap-[2cqw] justify-center">
            <span className="text-[#C9A96E] font-medium w-[12cqw] text-right">Email</span>
            <span className="text-white/30">|</span>
            <span className="w-[24cqw] text-left">nocturneindonesia.official.com</span>
          </div>
          <div className="flex items-center gap-[2cqw] justify-center">
            <span className="text-[#C9A96E] font-medium w-[12cqw] text-right">Website</span>
            <span className="text-white/30">|</span>
            <span className="w-[24cqw] text-left">nocturneindonesia.com</span>
          </div>
        </div>
      </div>

      <div className="w-full mt-auto relative z-10 pt-[4cqh]">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent opacity-30 mb-[3cqh]"></div>
        <p className="text-[#6B7280] text-[1.5cqw] tracking-widest font-medium uppercase">
          © Nocturne Creative Studio
        </p>
      </div>

    </div>
  );
}
