import React from 'react';
import { SlideLayout } from './SlideLayout';

export function Slide5() {
  const frames = [
    { label: "Contoh Tampilan 1", caption: "Clean", imagePlaceholder: "bg-gradient-to-br from-gray-100 to-gray-300" },
    { label: "Contoh Tampilan 2", caption: "Warm", imagePlaceholder: "bg-gradient-to-br from-[#FFF8ED] to-[#FFE4C4]" },
    { label: "Contoh Tampilan 3", caption: "Trustworthy", imagePlaceholder: "bg-gradient-to-br from-[#E6F0FA] to-[#BFE0FF]" }
  ];

  return (
    <SlideLayout 
      title="Referensi Tampilan Website"
      subtitle="Profesional, hangat, dan mencerminkan nilai-nilai panti."
      bgWhite={false}
    >
      <div className="h-full flex flex-col justify-between pt-[2cqh]">
        <div className="flex justify-between gap-[4cqw] flex-1">
          {frames.map((frame, idx) => (
            <div key={idx} className="flex flex-col flex-1 gap-[2cqh]">
              {/* Frame Wrapper */}
              <div className="flex-1 rounded-[1.5cqw] border-[0.3cqw] border-[#C9A96E]/40 overflow-hidden relative shadow-2xl bg-white flex flex-col group hover:border-[#C9A96E] transition-colors">
                
                {/* Browser-like Header */}
                <div className="h-[3cqh] bg-gray-100 border-b border-gray-200 flex items-center px-[1cqw] gap-[0.5cqw]">
                  <div className="w-[1cqw] h-[1cqw] rounded-full bg-red-400"></div>
                  <div className="w-[1cqw] h-[1cqw] rounded-full bg-yellow-400"></div>
                  <div className="w-[1cqw] h-[1cqw] rounded-full bg-green-400"></div>
                </div>

                {/* Content Area */}
                <div className={`flex-1 ${frame.imagePlaceholder} flex flex-col`}>
                  {/* Mock content blocks */}
                  <div className="h-[20%] w-full bg-white/50 backdrop-blur-sm"></div>
                  <div className="flex-1 p-[2cqw] flex flex-col gap-[1cqw]">
                    <div className="w-[60%] h-[2cqw] bg-black/10 rounded-full"></div>
                    <div className="w-[80%] h-[1.5cqw] bg-black/5 rounded-full"></div>
                    <div className="w-[40%] h-[1.5cqw] bg-black/5 rounded-full"></div>
                    
                    <div className="mt-auto grid grid-cols-2 gap-[1cqw]">
                      <div className="aspect-square bg-black/5 rounded-[1cqw]"></div>
                      <div className="aspect-square bg-black/5 rounded-[1cqw]"></div>
                    </div>
                  </div>
                </div>

                {/* Overlay Label */}
                <div className="absolute inset-0 bg-[#0A1628]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                  <span className="text-white text-[1.8cqw] font-bold border border-white/30 px-[2cqw] py-[1cqh] rounded-full">
                    {frame.label}
                  </span>
                </div>
              </div>

              {/* Caption */}
              <div className="text-center">
                <span className="text-[#6B7280] text-[2cqw] font-medium tracking-wide">
                  {frame.caption}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[4cqh] text-center border-t border-white/10 pt-[2cqh]">
          <p className="text-[#C9A96E] text-[1.6cqw] italic font-medium">
            * Tampilan final akan disesuaikan sepenuhnya dengan identitas dan kebutuhan panti.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
