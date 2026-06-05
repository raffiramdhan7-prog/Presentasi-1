import React from 'react';
import { SlideLayout } from './SlideLayout';
import { ArrowRight } from 'lucide-react';

export function Slide7() {
  const steps = [
    "Diskusi Kebutuhan",
    "Pengerjaan Website",
    "Pengiriman Prototype",
    "Revisi & Persetujuan",
    "Pembayaran",
    "Serah Terima & Domain"
  ];

  return (
    <SlideLayout 
      title="Alur Kerja Sama"
      subtitle="Proses yang jelas dan mengutamakan kepuasan panti."
    >
      <div className="h-full flex flex-col justify-center gap-[6cqh]">
        
        <div className="flex items-center justify-between w-full relative">
          {/* Background Connecting Line */}
          <div className="absolute top-1/2 left-[5%] right-[5%] h-[0.3cqw] bg-gray-200 -translate-y-1/2 z-0"></div>
          
          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="relative z-10 flex flex-col items-center gap-[2cqh] w-[14cqw]">
                {/* Number Badge */}
                <div className="w-[5cqw] h-[5cqw] rounded-full bg-[#0A1628] border-[0.4cqw] border-white shadow-md flex items-center justify-center text-[#C9A96E] text-[2cqw] font-black">
                  {idx + 1}
                </div>
                
                {/* Text Card */}
                <div className="bg-white border border-gray-200 rounded-[1cqw] p-[1.5cqw] w-full text-center shadow-sm h-[8cqh] flex items-center justify-center">
                  <span className="text-[#0A1628] text-[1.4cqw] font-bold leading-tight">
                    {step}
                  </span>
                </div>
              </div>

              {/* Arrow Connector (except after last item) */}
              {idx < steps.length - 1 && (
                <div className="relative z-10 text-[#0A1628] shrink-0 mx-[-2cqw]">
                  <ArrowRight className="w-[3cqw] h-[3cqw]" strokeWidth={3} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="text-center mt-[4cqh]">
          <div className="inline-block bg-[#0A1628]/5 px-[3cqw] py-[1.5cqh] rounded-full">
            <p className="text-[#6B7280] text-[1.8cqw] italic font-medium">
              "Panti memiliki hak penuh atas website setelah proses serah terima selesai."
            </p>
          </div>
        </div>

      </div>
    </SlideLayout>
  );
}
