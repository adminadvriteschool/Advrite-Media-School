import { Triangle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-viz-black pt-32 pb-8 border-t border-white/5 mt-auto relative z-10">
      <div className="max-w-[1560px] mx-auto px-6 md:px-10 lg:px-12 xl:px-16 w-full">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Triangle className="text-viz-primary w-8 h-8 fill-viz-primary rotate-180" />
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none tracking-wider text-white">ADVRITE</span>
              <span className="text-[10px] tracking-[0.2em] text-viz-primary font-semibold">MEDIA SCHOOL</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-6 md:gap-8">
            <a href="#home" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Home</a>
            <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">About</a>
            <a href="#course" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Course</a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Contact</a>
            <a href="https://advrite.com/" target="_blank" rel="noopener noreferrer" className="text-viz-primary hover:text-white transition-colors text-sm font-medium">Advrite</a>
          </div>

          {/* Socials */}
          <div className="flex items-center justify-center gap-4">
            <a href="https://www.instagram.com/advritemediaschool/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="group relative overflow-hidden w-[44px] h-[44px] rounded-full border border-white/15 bg-white/[0.03] inline-flex items-center justify-center shrink-0 text-white transition-all duration-300 ease-out hover:border-[#DD2A7B]/60 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(221,42,123,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B]/60">
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />
              <svg className="relative z-10 w-[22px] h-[22px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-[44px] h-[44px] rounded-full border border-white/15 bg-white/[0.03] inline-flex items-center justify-center shrink-0 text-white transition-all duration-300 ease-out hover:bg-[#1877F2] hover:border-[#1877F2] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(24,119,242,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2]/60">
              <svg className="w-[22px] h-[22px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" /></svg>
            </a>
            <a href="https://www.youtube.com/@AdvriteMediaSchool" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-[44px] h-[44px] rounded-full border border-white/15 bg-white/[0.03] inline-flex items-center justify-center shrink-0 text-white transition-all duration-300 ease-out hover:bg-[#FF0000] hover:border-[#FF0000] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF0000]/60">
              <svg className="w-[22px] h-[22px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
            </a>
          </div>

        </div>

        {/* Part of ADVrite Parent Brand Banner */}
        <div className="mb-12 p-6 md:p-8 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl text-left">
            <p className="text-viz-primary text-xs md:text-sm font-bold uppercase tracking-widest mb-2">Part of Advrite</p>
            <p className="text-white/70 text-sm md:text-base leading-relaxed">
              Advrite is a Creative &amp; Digital Marketing brand providing branding, digital marketing, graphic design, video production and web design services.
            </p>
          </div>
          <div className="shrink-0">
            <a 
              href="https://advrite.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-viz-primary text-black font-bold text-sm transition-all duration-300 hover:brightness-110 hover:scale-[1.02] shadow-[0_4px_16px_rgba(0,204,204,0.3)]"
            >
              <span>Visit Advrite</span>
            </a>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="text-center border-t border-white/10 pt-8">
          <p className="text-gray-500 text-xs">
            © 2026 Advrite Media School. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
