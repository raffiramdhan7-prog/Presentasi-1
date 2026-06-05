import React from 'react';
import { SlideLayout } from './SlideLayout';
import { Laptop, Handshake, Clock, ShieldCheck } from 'lucide-react';

export function Slide2() {
  const cards = [
    {
      icon: Laptop,
      title: "Studio Digital Profesional",
      desc: "Kami bergerak di bidang pembuatan website dan layanan digital kreatif."
    },
    {
      icon: Handshake,
      title: "Berorientasi pada Kebutuhan Klien",
      desc: "Setiap solusi kami sesuaikan dengan kebutuhan spesifik masing-masing klien."
    },
    {
      icon: Clock,
      title: "Pengerjaan Cepat & Terstruktur",
      desc: "Estimasi pengerjaan 7 hari kerja dengan proses yang transparan."
    },
    {
      icon: ShieldCheck,
      title: "Transparan & Terpercaya",
      desc: "Pembayaran dilakukan setelah prototype disetujui, tanpa biaya tersembunyi."
    }
  ];

  return (
    <SlideLayout title="Tentang Nocturne">
      <div className="h-full flex flex-col justify-center">
        <div className="grid grid-cols-2 gap-[4cqw] max-w-[80cqw] mx-auto h-[50cqh]">
          {cards.map((card, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-gray-100 rounded-[2cqw] p-[3cqw] shadow-lg shadow-black/5 flex gap-[2.5cqw] items-start hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-[#0A1628]/5 p-[1.5cqw] rounded-[1.5cqw] shrink-0 text-[#0A1628]">
                <card.icon className="w-[4cqw] h-[4cqw]" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-[1cqh]">
                <h3 className="text-[#0A1628] text-[2.2cqw] font-bold leading-tight">
                  {card.title}
                </h3>
                <p className="text-[#6B7280] text-[1.6cqw] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
