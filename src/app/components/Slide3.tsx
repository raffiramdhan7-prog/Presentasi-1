import React from 'react';
import { SlideLayout } from './SlideLayout';
import { CheckCircle2 } from 'lucide-react';

export function Slide3() {
  const existing = [
    "Aktif di Instagram",
    "Aktif di YouTube",
    "Aktif di Facebook",
    "Dapat dihubungi via WhatsApp",
    "Sudah diliput berbagai media"
  ];

  return (
    <SlideLayout title="Apa yang Kami Ketahui">
      <div className="h-full flex items-center justify-center pb-[2cqh]">
        <div className="flex w-full gap-[4cqw] h-[55cqh] max-h-full">
          
          {/* Left Column */}
          <div className="flex-1 flex flex-col bg-white rounded-[2cqw] p-[3cqw] shadow-md border border-gray-100 h-full">
            <div className="mb-[2cqh] flex items-center gap-[1.5cqw] shrink-0">
              <div className="w-[1cqw] h-[4cqh] bg-green-500 rounded-full"></div>
              <h3 className="text-[#0A1628] text-[2.2cqw] font-bold">
                Fondasi Digital yang Sudah Kuat
              </h3>
            </div>
            
            <div className="flex flex-col gap-[2cqh] mt-[2cqh] flex-1 justify-center">
              {existing.map((item, idx) => (
                <div key={idx} className="flex items-center gap-[1.5cqw]">
                  <CheckCircle2 className="w-[2.5cqw] h-[2.5cqw] text-green-500 shrink-0" />
                  <span className="text-[#6B7280] text-[1.8cqw] font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="flex-1 flex flex-col justify-center relative h-full">
            <div className="absolute top-0 right-0 w-[8cqw] h-[8cqw] border-t-[0.5cqw] border-r-[0.5cqw] border-[#C9A96E] rounded-tr-[2cqw] opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-[8cqw] h-[8cqw] border-b-[0.5cqw] border-l-[0.5cqw] border-[#C9A96E] rounded-bl-[2cqw] opacity-50"></div>
            
            <div className="bg-[#0A1628] rounded-[2cqw] p-[3cqw] h-full flex flex-col justify-center shadow-xl border-l-[1cqw] border-[#C9A96E] relative z-10">
              <h3 className="text-[#C9A96E] text-[2cqw] font-bold mb-[3cqh] uppercase tracking-wider text-center shrink-0">
                Yang Belum Ada
              </h3>
              
              <div className="bg-white/5 rounded-[1.5cqw] p-[2.5cqw] backdrop-blur-sm border border-white/10 flex-1 flex items-center justify-center">
                <p className="text-white text-[2cqw] leading-[1.6] text-center font-medium">
                  "Satu platform resmi yang menyatukan semua informasi, pencapaian, dan kemudahan donasi dalam <span className="text-[#C9A96E]">satu tempat yang profesional</span> dan dapat diakses siapapun, kapanpun."
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </SlideLayout>
  );
}
