import React from "react";
import { ShoppingBag, Globe, Search, Sparkles, Scissors } from "lucide-react";
import { Dictionary } from "../types";

interface HeaderProps {
  currentLang: "kg" | "ru";
  setLang: (lang: "kg" | "ru") => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  dict: Dictionary;
  scrollToBuilder: () => void;
  scrollToProducts: () => void;
}

export default function Header({
  currentLang,
  setLang,
  searchQuery,
  setSearchQuery,
  cartCount,
  onOpenCart,
  dict,
  scrollToBuilder,
  scrollToProducts
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 shadow-xs text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Brand */}
          <div className="flex-1 md:flex-initial flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-[#D4AF37] shadow-xl transform hover:rotate-12 transition-transform duration-300">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="block text-xl font-display font-bold tracking-wider text-white">
                {dict.storeName}
              </span>
              <span className="block text-[10px] tracking-widest text-[#D4AF37] font-serif font-medium uppercase">
                {dict.slogan}
              </span>
            </div>
          </div>

          {/* Search bar inside header (Hidden on tiny mobile, shown elsewhere) */}
          <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
            <input
              type="text"
              id="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={dict.searchPlaceholder}
              className="w-full px-4 py-2.5 pl-10 pr-4 bg-[#121212] border border-white/10 rounded-full text-sm text-white placeholder-gray-500 focus:outline-hidden focus:ring-2 focus:ring-[#D4AF37]/35 focus:border-[#D4AF37] transition-all duration-300"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          </div>

          {/* Action Links & Controls */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Nav anchors */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
              <button
                id="nav-catalogue"
                onClick={scrollToProducts}
                className="hover:text-white hover:underline decoration-[#D4AF37] underline-offset-4 transition-all"
              >
                {dict.allProducts}
              </button>
              <button
                id="nav-builder"
                onClick={scrollToBuilder}
                className="flex items-center gap-1.5 text-[#D4AF37] hover:text-[#b8972f] bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 transition-all"
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>{dict.customBuilderTitle.split(" ")[0]} Builder</span>
              </button>
            </nav>

            {/* Language Switcher */}
            <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/10">
              <button
                onClick={() => setLang("kg")}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all ${
                  currentLang === "kg"
                    ? "bg-[#D4AF37] text-black shadow-sm"
                    : "text-gray-400 hover:text-white"
                }`}
                title="Кыргыз тили"
              >
                KG
              </button>
              <button
                onClick={() => setLang("ru")}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all ${
                  currentLang === "ru"
                    ? "bg-[#D4AF37] text-black shadow-sm"
                    : "text-gray-400 hover:text-white"
                }`}
                title="Русский язык"
              >
                RU
              </button>
            </div>

            {/* Cart Bag Trigger */}
            <button
              id="header-cart-btn"
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full hover:bg-white/5 text-gray-300 hover:text-white transition-all focus:outline-hidden"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#D4AF37] text-[10px] font-bold text-black shadow-md animate-bounce ring-2 ring-[#0A0A0A]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Search - Visible under Header on mobile devices */}
        <div className="md:hidden pb-4 px-1 relative">
          <input
            type="text"
            id="search-input-mobile"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            className="w-full px-4 py-2 pl-9 bg-[#121212] border border-white/10 rounded-full text-xs text-white focus:outline-hidden focus:border-[#D4AF37] transition-all duration-300"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-2.5" />
        </div>
      </div>
    </header>
  );
}
