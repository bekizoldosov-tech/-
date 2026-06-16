import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, Gem, MapPin } from "lucide-react";
import { Dictionary } from "../types";

interface HeroProps {
  dict: Dictionary;
  currentLang: "kg" | "ru";
  onExploreClick: () => void;
  onCustomClick: () => void;
}

export default function Hero({ dict, currentLang, onExploreClick, onCustomClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0A] py-16 sm:py-24 border-b border-white/5">
      {/* Abstract Background Ornament Shapes */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="absolute right-0 top-0 w-96 h-96 text-gold-200/50" fill="currentColor" viewBox="0 0 100 100">
          <path d="M50 0 C60 30 90 40 100 50 C90 60 60 70 50 100 C40 70 10 60 0 50 C10 40 40 30 50 0 Z" />
        </svg>
        <svg className="absolute left-10 bottom-0 w-80 h-80 text-gold-200/50" fill="currentColor" viewBox="0 0 100 100">
          <path d="M50 15 C20 40 20 70 50 85 C80 70 80 40 50 15 Z" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4.5 py-1.5 text-[#D4AF37] text-xs sm:text-sm shadow-xs backdrop-blur-xs">
              <Sparkles className="w-4 h-4 text-[#D4AF37] animate-spin" />
              <span className="font-medium tracking-wide">
                {currentLang === "kg" ? "Кыргызстандын алдыңкы бренд дүкөнү" : "Ведущий бренд одежды в Кыргызстане"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight">
              {currentLang === "kg" ? (
                <>
                  Кыргыздын <span className="text-[#D4AF37] underline decoration-[#D4AF37]/50">Этно Жүрөгү</span>, <br /> Заманбап Дизайн
                </>
              ) : (
                <>
                  Сердце кыргызского <span className="text-[#D4AF37] underline decoration-[#D4AF37]/50">Этно-Стиля</span> <br /> в Новом Прочтении
                </>
              )}
            </h1>

            <p className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-gray-400 font-light leading-relaxed">
              {currentLang === "kg" 
                ? "Биздин улуттук чапандар, заманбап бомберлер жана капсулалык тоо кийимдерибиз сиздин мүнөзүңүздү көрсөтөт. Жеке стилистибиз Мурас АИ менен бирге образ тандаңыз жана өзүңүзгө чапан долбоорлоңуз!"
                : "Откройте для себя чапаны ручной работы, оверсайз-худи с древней рунической символикой и премиальные украшения. Разработайте личную этно-капсулу при поддержке умного стилиста Мураса АИ!"}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="hero-explore-btn"
                onClick={onExploreClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#D4AF37] hover:bg-[#b8972f] text-black font-bold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[#D4AF37]/15 flex items-center justify-center gap-2"
              >
                <span>{currentLang === "kg" ? "Каталогду Көрүү" : "Смотреть Каталог"}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button
                id="hero-custom-btn"
                onClick={onCustomClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-transparent hover:bg-white/5 text-white font-medium border border-white/10 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2"
              >
                <span>{currentLang === "kg" ? "Чапан Дизайнери" : "Конструктор Чапанов"}</span>
              </button>
            </div>

            {/* Micro Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left space-y-1">
                <span className="block text-2xl font-bold font-display text-[#D4AF37]">100%</span>
                <span className="block text-[11px] text-slate-300 font-light max-w-[100px] mx-auto lg:mx-0 uppercase tracking-widest leading-tight">
                  {currentLang === "kg" ? "Кол Саймасы" : "Ручная Сайма"}
                </span>
              </div>
              <div className="text-center lg:text-left space-y-1 border-x border-white/5 px-2">
                <span className="block text-2xl font-bold font-display text-[#D4AF37]">925</span>
                <span className="block text-[11px] text-slate-300 font-light max-w-[100px] mx-auto lg:mx-0 uppercase tracking-widest leading-tight">
                  {currentLang === "kg" ? "Накта Күмүш" : "Чистое Серебро"}
                </span>
              </div>
              <div className="text-center lg:text-left space-y-1">
                <span className="block text-2xl font-bold font-display text-[#D4AF37]">Бишкек</span>
                <span className="block text-[11px] text-slate-300 font-light max-w-[100px] mx-auto lg:mx-0 uppercase tracking-widest leading-tight">
                  {currentLang === "kg" ? "Тез Жеткирүү" : "Быстрый Курьер"}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Right Visuals - CSS & SVG High-end Interactive Apparel mockup */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-72 sm:w-80 h-96 rounded-2xl bg-[#121212] border border-white/10 shadow-2xl overflow-hidden p-6 hover:scale-[1.02] transition-transform duration-500 backdrop-blur-xs flex flex-col justify-between group">
              {/* Overlay decorative lines */}
              <div className="absolute inset-x-0 bottom-0 top-0 bg-radial-gradient from-transparent to-black/30 pointer-events-none" />
              
              {/* Card Header */}
              <div className="flex justify-between items-center relative z-10">
                <div className="flex items-center gap-1 bg-black/45 border border-[#D4AF37]/50 px-2.5 py-1 rounded-full text-[10px] text-[#D4AF37] font-mono tracking-widest">
                  <Gem className="w-3 h-3 text-[#D4AF37] animate-pulse" />
                  <span>PREMIUM COUTURE</span>
                </div>
                <div className="text-[11px] text-gold-200/80 tracking-widest font-serif font-light flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>KG - ALATOO</span>
                </div>
              </div>

              {/* Central Vector Chapan Garment Drawing */}
              <div className="flex justify-center my-4 relative z-10 h-48 select-none">
                <div className="w-36 h-48 relative flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                  {/* Coat Silhouette background padding */}
                  <div className="absolute inset-x-0 top-6 bottom-4 bg-red-950/40 rounded-b-3xl border-t-8 border-[#D4AF37]" />
                  
                  {/* Left sleeve shadow */}
                  <div className="absolute left-0 top-6 w-12 h-28 bg-[#1a1a1a] rounded-b-2xl rounded-tl-3xl shadow-md rotate-12 origin-top transform-gpu border-l border-b border-[#D4AF37]/30" />
                  {/* Right sleeve shadow */}
                  <div className="absolute right-0 top-6 w-12 h-28 bg-[#1a1a1a] rounded-b-2xl rounded-tr-3xl shadow-md -rotate-12 origin-top transform-gpu border-r border-b border-[#D4AF37]/30" />
                  
                  {/* Central Body coat */}
                  <div className="absolute w-24 h-40 bg-[#121212] border-r-2 border-l-2 border-b-2 border-[#D4AF37] rounded-b-3xl rounded-t-lg shadow-lg flex flex-col justify-between overflow-hidden">
                    {/* Golden collar lapels */}
                    <div className="flex justify-between w-full h-12 bg-[#b8972f]/90 relative">
                      <div className="w-1/2 h-full bg-[#D4AF37] origin-top-left -skew-x-12 border-r border-[#9a7c20]" />
                      <div className="w-1/2 h-full bg-[#D4AF37] origin-top-right skew-x-12 border-l border-[#9a7c20]" />
                    </div>
                    {/* Intricate golden central pattern embroidery drawing via CSS/SVG */}
                    <div className="flex justify-center p-2 opacity-80">
                      <svg className="w-14 h-14 text-[#D4AF37] animate-pulse" fill="currentColor" viewBox="0 0 100 100">
                        <path d="M50 10 C30 30 30 50 50 70 C70 50 70 30 50 10 Z M50 25 C60 40 60 50 50 60 C40 50 40 40 50 25 Z" />
                      </svg>
                    </div>
                    {/* Embroidery on skirt line */}
                    <div className="h-6 w-full bg-[#D4AF37]/90 border-t border-[#9a7c20] flex items-center justify-around">
                      <span className="w-1 h-3 bg-red-950 rounded-full" />
                      <span className="w-1 h-3 bg-red-950 rounded-full" />
                      <span className="w-1 h-3 bg-red-950 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer detail */}
              <div className="relative z-10 text-center border-t border-[#D4AF37]/20 pt-3">
                <span className="block text-xs text-gold-200/60 uppercase tracking-widest font-mono">
                  Featured Model
                </span>
                <span className="block text-sm font-serif font-semibold text-white italic mt-0.5">
                  Khan Chapan Classic
                </span>
              </div>
            </div>

            {/* Glowing background halo */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#D4AF37]/15 to-white/5 blur-xl opacity-50 -z-10 group-hover:opacity-75 transition-opacity" />
          </div>

        </div>
      </div>
    </section>
  );
}
