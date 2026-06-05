import React from 'react';
import { SlideLayout } from './SlideLayout';
import { Check, Shield, Brain, Globe2 } from 'lucide-react';

export function Slide6() {
  const features = [
    "Desain website profesional",
    "Halaman profil, kegiatan, galeri & donasi",
    "Fitur sesuai permintaan panti",
    "Tampilan mobile friendly",
    "Estimasi pengerjaan 7 hari kerja",
    "Pemeliharaan website (opsional)"
  ];

  const domainBenefits = [
    { icon: Shield, title: "Kepercayaan Instan", desc: ".com dikenal dan dipercaya secara global oleh semua kalangan." },
    { icon: Brain, title: "Mudah Diingat", desc: "Lebih singkat dan familiar, tidak rawan salah ketik seperti .web.id" },
    { icon: Globe2, title: "Jangkauan Global", desc: "Membuka peluang donatur dari luar kota bahkan luar negeri." }
  ];

  return (
    <SlideLayout 
      title="Investasi untuk Panti"
      subtitle="Transparan, terjangkau, tanpa biaya tersembunyi."
    >
      <div className="h-full flex items-stretch justify-center gap-[4cqw] pb-[2cqh]">
        
        {/* Left Card - Main Package */}
        <div className="flex-1 bg-white border-[0.3cqw] border-[#0A1628] rounded-[2cqw] p-[3cqw] relative shadow-lg flex flex-col">
          <div className="absolute top-0 left-[4cqw] -translate-y-1/2 bg-[#0A1628] text-white px-[2cqw] py-[0.5cqh] rounded-full text-[1.4cqw] font-bold tracking-wide">
            Paket Website Lengkap
          </div>
          
          <div className="mt-[1cqh] shrink-0">
            <div className="flex items-center gap-[2cqw] mb-[0.5cqh]">
              <span className="text-[#6B7280] text-[1.8cqw] line-through decoration-red-500 decoration-[0.3cqw]">
                Rp500.000
              </span>
              <span className="bg-red-500 text-white text-[1cqw] font-bold px-[1cqw] py-[0.3cqh] rounded-full">
                SPESIAL
              </span>
            </div>
            <h2 className="text-[#0A1628] text-[4cqw] font-black leading-none">
              Rp350.000
            </h2>
            <p className="text-[#6B7280] text-[1.4cqw] mt-[0.5cqh] font-medium">
              Pembayaran setelah prototype disetujui
            </p>
          </div>

          <hr className="my-[2cqh] border-gray-200 shrink-0" />

          <ul className="space-y-[1cqh] flex-1 flex flex-col justify-center">
            {features.map((feat, idx) => (
              <li key={idx} className="flex items-center gap-[1.5cqw]">
                <div className="bg-[#0A1628]/10 rounded-full p-[0.3cqw]">
                  <Check className="w-[1.5cqw] h-[1.5cqw] text-[#0A1628]" strokeWidth={3} />
                </div>
                <span className="text-[#0A1628] text-[1.6cqw] font-medium leading-tight">
                  {feat}
                </span>
              </li>
            ))}
          </ul>
          
          <div className="mt-auto pt-[1cqh] border-t border-gray-100 shrink-0">
            <p className="text-[#6B7280] text-[1.2cqw] italic">
              * Domain bawaan: .web.id / .my.id / .biz.id
            </p>
          </div>
        </div>

        {/* Right Card - Domain Upgrade */}
        <div className="flex-1 bg-white border-[0.4cqw] border-[#0A1628] rounded-[2cqw] p-[3cqw] relative shadow-2xl flex flex-col">
          {/* Gold Top Accent */}
          <div className="absolute top-0 left-0 right-0 h-[1cqh] bg-[#C9A96E] rounded-t-[1.6cqw]"></div>
          
          <div className="absolute top-0 left-[4cqw] -translate-y-1/2 bg-[#C9A96E] text-[#0A1628] px-[2cqw] py-[0.5cqh] rounded-full text-[1.4cqw] font-bold tracking-wide">
            Upgrade Domain .com
          </div>
          
          <div className="absolute -top-[1.5cqh] right-[4cqw] bg-[#0A1628] text-[#C9A96E] px-[1.5cqw] py-[0.4cqh] rounded-full text-[1.2cqw] font-bold uppercase tracking-widest shadow-md">
            Direkomendasikan
          </div>
          
          <div className="mt-[1cqh] shrink-0">
            <h2 className="text-[#0A1628] text-[4cqw] font-black leading-none">
              +Rp150.000
            </h2>
            <p className="text-[#6B7280] text-[1.4cqw] mt-[0.5cqh] font-medium">
              Tambahan dari Paket Utama (Per Tahun)
            </p>
          </div>

          <hr className="my-[2cqh] border-gray-200 shrink-0" />

          <div className="space-y-[2cqh] flex-1 flex flex-col justify-center">
            {domainBenefits.map((item, idx) => (
              <div key={idx} className="flex gap-[1.5cqw] items-start">
                <div className="bg-[#0A1628] text-[#C9A96E] p-[0.8cqw] rounded-[1cqw] shrink-0 h-fit">
                  <item.icon className="w-[2cqw] h-[2cqw]" />
                </div>
                <div>
                  <h4 className="text-[#0A1628] text-[1.6cqw] font-bold leading-tight mb-[0.3cqh]">
                    {item.title}
                  </h4>
                  <p className="text-[#6B7280] text-[1.3cqw] leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </SlideLayout>
  );
}
