import React from 'react';
import { SlideLayout } from './SlideLayout';
import { Building2, Heart, Image as ImageIcon, Users, FileText, Phone } from 'lucide-react';

export function Slide4() {
  const features = [
    {
      icon: Building2,
      title: "Profil Panti",
      desc: "Sejarah, visi misi, dan informasi lengkap panti tersaji rapi."
    },
    {
      icon: Heart,
      title: "Fitur Donasi",
      desc: "Donatur dapat berdonasi langsung melalui website kapanpun."
    },
    {
      icon: ImageIcon,
      title: "Galeri Kegiatan",
      desc: "Dokumentasi kegiatan dan liputan media tersimpan permanen."
    },
    {
      icon: Users,
      title: "Profil Pengurus & Anak",
      desc: "Memperkenalkan panti secara personal dan humanis kepada publik."
    },
    {
      icon: FileText,
      title: "Program & Kegiatan",
      desc: "Seluruh program yang berjalan terdokumentasi dan mudah ditemukan."
    },
    {
      icon: Phone,
      title: "Kontak & Relawan",
      desc: "Masyarakat yang ingin menjadi relawan dapat mendaftar langsung."
    }
  ];

  return (
    <SlideLayout 
      title="Solusi yang Kami Tawarkan"
      subtitle="Website resmi yang informatif, profesional, dan memudahkan donatur untuk terlibat langsung."
    >
      <div className="h-full flex flex-col justify-center pb-[2cqh]">
        <div className="grid grid-cols-3 gap-x-[3cqw] gap-y-[4cqh] w-full">
          {features.map((item, idx) => (
            <div 
              key={idx}
              className="bg-[#F3F4F6] rounded-r-[1.5cqw] p-[2.5cqw] border-l-[0.8cqw] border-[#0A1628] shadow-sm hover:shadow-md transition-shadow flex flex-col gap-[1.5cqh]"
            >
              <div className="flex items-center gap-[1.5cqw]">
                <div className="bg-white p-[1cqw] rounded-full shadow-sm text-[#0A1628]">
                  <item.icon className="w-[3cqw] h-[3cqw]" strokeWidth={2} />
                </div>
                <h3 className="text-[#0A1628] text-[2cqw] font-bold leading-tight">
                  {item.title}
                </h3>
              </div>
              <p className="text-[#6B7280] text-[1.6cqw] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
