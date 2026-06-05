import React from 'react';

interface SlideLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  bgWhite?: boolean;
}

export function SlideLayout({ children, title, subtitle, bgWhite = true }: SlideLayoutProps) {
  return (
    <div className={`w-full h-full flex flex-col ${bgWhite ? 'bg-[#FAFAFA]' : 'bg-[#0A1628]'} @container`}>
      {/* Header Band */}
      <header className="bg-[#0A1628] w-full px-[6cqw] py-[2.5cqh] flex flex-col justify-center border-b-[0.5cqh] border-[#C9A96E] shrink-0">
        <h1 className="text-white text-[3.2cqw] font-bold leading-tight">{title}</h1>
        {subtitle && (
          <p className="text-[#C9A96E] text-[1.6cqw] mt-[0.5cqh] opacity-90">{subtitle}</p>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full px-[6cqw] py-[3cqh] relative overflow-hidden flex flex-col min-h-0">
        {children}
      </main>

      {/* Footer Band */}
      <footer className="w-full px-[6cqw] py-[2cqh] flex justify-between items-center bg-transparent shrink-0">
        <div className="flex-1"></div>
        <div className="text-[1.2cqw] font-bold tracking-widest uppercase flex items-center gap-[1cqw]">
          <span className={bgWhite ? 'text-[#0A1628]' : 'text-white'}>Nocturne</span>
          <span className={bgWhite ? 'text-[#C9A96E]' : 'text-[#C9A96E]'}>Creative Studio</span>
        </div>
      </footer>
    </div>
  );
}
