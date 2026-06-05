import React from 'react';
import { SlideLayout } from './SlideLayout';
import { ChevronRight } from 'lucide-react';

export function Slide8() {
  const contentItems = [
    "Profil lengkap panti (sejarah, visi, misi)",
    "Foto kegiatan minimal 10-15 foto",
    "Daftar program yang sedang berjalan",
    "Nomor rekening untuk fitur donasi",
    "Kontak resmi yang ingin ditampilkan"
  ];

  const visualItems = [
    "Logo panti (jika sudah ada)",
    "Preferensi warna atau tema (jika ada)",
    "Nama domain yang diinginkan"
  ];

  return (
    <SlideLayout 
      title="Yang Perlu Disiapkan Panti"
      subtitle="Agar proses pengerjaan dapat berjalan lancar dan tepat waktu."
    >
      <div className="h-full flex flex-col justify-center pb-[2cqh] gap-[2cqh]">
        
        <div className="flex gap-[4cqw] w-full max-w-[85cqw] mx-auto h-[40cqh]">
          
          {/* Left Column */}
          <div className="flex-1 bg-white border border-gray-100 rounded-[2cqw] p-[3cqw] shadow-lg flex flex-col relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-[12cqw] h-[12cqw] bg-[#0A1628]/5 rounded-bl-[8cqw] -mr-[4cqw] -mt-[4cqw]"></div>
            
            <h3 className="text-[#0A1628] text-[2.2cqw] font-bold mb-[2cqh] pb-[1.5cqh] border-b-[0.2cqw] border-gray-100 relative z-10 shrink-0">
              Konten & Informasi
            </h3>
            
            <ul className="space-y-[1.5cqh] relative z-10 flex-1 flex flex-col justify-center">
              {contentItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-[1cqw]">
                  <div className="mt-[0.3cqh] bg-[#0A1628] rounded-full p-[0.2cqw] text-white shrink-0">
                    <ChevronRight className="w-[1.2cqw] h-[1.2cqw]" strokeWidth={3} />
                  </div>
                  <span className="text-[#6B7280] text-[1.6cqw] font-medium leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column */}
          <div className="flex-1 bg-white border border-gray-100 rounded-[2cqw] p-[3cqw] shadow-lg flex flex-col relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-[12cqw] h-[12cqw] bg-[#C9A96E]/10 rounded-bl-[8cqw] -mr-[4cqw] -mt-[4cqw]"></div>
            
            <h3 className="text-[#0A1628] text-[2.2cqw] font-bold mb-[2cqh] pb-[1.5cqh] border-b-[0.2cqw] border-gray-100 relative z-10 shrink-0">
              Identitas Visual
            </h3>
            
            <ul className="space-y-[1.5cqh] relative z-10 flex-1 flex flex-col justify-start mt-[1cqh]">
              {visualItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-[1cqw]">
                  <div className="mt-[0.3cqh] bg-[#0A1628] rounded-full p-[0.2cqw] text-white shrink-0">
                    <ChevronRight className="w-[1.2cqw] h-[1.2cqw]" strokeWidth={3} />
                  </div>
                  <span className="text-[#6B7280] text-[1.6cqw] font-medium leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Special Note Box */}
        <div className="bg-[#0A1628] rounded-[1.5cqw] p-[2cqw] border-l-[0.8cqw] border-[#C9A96E] shadow-md w-full max-w-[85cqw] mx-auto text-center shrink-0">
          <p className="text-[#C9A96E] text-[1.6cqw] italic font-medium">
            "Belum punya logo? Tenang, kami siap membantu membuatkannya."
          </p>
        </div>
        
      </div>
    </SlideLayout>
  );
}
