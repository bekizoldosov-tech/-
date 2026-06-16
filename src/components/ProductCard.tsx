import React from "react";
import { Star, Eye, ShoppingCart, Sparkles } from "lucide-react";
import { Product, Dictionary } from "../types";

interface ProductCardProps {
  key?: string | number;
  product: Product;
  currentLang: "kg" | "ru";
  dict: Dictionary;
  onQuickView: (p: Product) => void;
  onAddToCart: (p: Product, size: string) => void;
}

// Custom beautiful responsive vector representations of the garments
export function RenderProductVector({ imageKey }: { imageKey: string }) {
  switch (imageKey) {
    case "royal-chapan":
      return (
        <div className="w-full h-full bg-red-950 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/40" />
          {/* Collar Ornament lines */}
          <div className="absolute top-0 w-full h-12 bg-gold-500/10 skew-y-6" />
          {/* Garment Shape */}
          <div className="w-24 h-36 bg-red-900 border-2 border-gold-500 rounded-b-2xl shadow-xl flex flex-col justify-between overflow-hidden relative">
            <div className="flex justify-between w-full h-10 bg-gold-600">
              <div className="w-1/2 h-full bg-gold-500 -skew-x-12 border-r border-amber-800" />
              <div className="w-1/2 h-full bg-gold-500 skew-x-12 border-l border-amber-800" />
            </div>
            {/* Intricate center chest embroidery pattern */}
            <div className="flex-1 flex items-center justify-center p-2 text-gold-200">
              <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 100 100">
                <path d="M50 15 C35 30 35 50 50 70 C65 50 65 30 50 15 Z" />
                <circle cx="50" cy="42" r="5" className="fill-red-900" />
              </svg>
            </div>
            {/* Gold Trim Bottom */}
            <div className="h-4 w-full bg-gold-500 border-t border-amber-800" />
          </div>
          {/* Traditional Background Watermark */}
          <span className="absolute bottom-2 right-2 text-xs text-gold-500/10 font-serif tracking-widest pointer-events-none">ПАТЕНТ</span>
        </div>
      );
    
    case "aruuke-jacket":
      return (
        <div className="w-full h-full bg-[#161616] flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/45" />
          <div className="w-20 h-32 bg-[#222222] border-2 border-white/10 rounded-lg shadow-lg relative flex flex-col justify-between overflow-hidden">
            {/* Stylish lapels */}
            <div className="h-8 we-full flex justify-between bg-white/5 border-b border-white/10">
              <div className="w-6 h-full bg-[#1e1e1e] origin-top-left rotate-45 border-r border-white/10" />
              <div className="w-6 h-full bg-[#1e1e1e] origin-top-right -rotate-45 border-l border-white/10" />
            </div>
            {/* Silver vertical embroidery detail */}
            <div className="flex-1 flex justify-center py-2">
              <div className="w-0.5 h-full bg-white/20 flex flex-col justify-around items-center">
                <span className="w-1.5 h-1.5 bg-silver-400 rounded-full border border-white/10" />
                <span className="w-2 h-2 bg-silver-400 rounded-full border border-white/10" />
                <span className="w-1.5 h-1.5 bg-silver-400 rounded-full border border-white/10" />
              </div>
            </div>
            {/* Stylish pockets */}
            <div className="flex justify-between px-3 pb-3">
              <span className="w-4 h-1 bg-white/10 rounded-xs" />
              <span className="w-4 h-1 bg-white/10 rounded-xs" />
            </div>
          </div>
        </div>
      );

    case "peaks-hoodie":
      return (
        <div className="w-full h-full bg-slate-900 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60" />
          {/* Peaks in background */}
          <div className="absolute bottom-6 w-full flex justify-around opacity-20 text-slate-500">
            <svg className="w-16 h-16 fill-current" viewBox="0 0 100 100">
              <polygon points="50,15 10,90 90,90" />
            </svg>
            <svg className="w-20 h-20 fill-current -ml-8" viewBox="0 0 100 100">
              <polygon points="50,5 5,90 95,90" />
            </svg>
          </div>
          {/* Hoodie frame */}
          <div className="w-24 h-28 relative flex flex-col items-center justify-center">
            {/* Hood */}
            <div className="w-14 h-10 bg-slate-800 rounded-t-full border-t border-slate-600 relative z-10" />
            {/* Body */}
            <div className="w-22 h-20 bg-slate-800 border-2 border-slate-700 rounded-b-xl shadow-md p-2 relative flex flex-col justify-between">
              {/* Graphic Print: Triangular Mountain peaks inside border */}
              <div className="border border-gold-500/20 p-1 flex items-center justify-center gap-1 bg-slate-900/50 rounded-sm">
                <svg className="w-6 h-6 text-gold-500" fill="currentColor" viewBox="0 0 100 100">
                  <polygon points="50,15 90,90 10,90" />
                </svg>
                <span className="text-[6px] font-mono text-gold-200 tracking-wider">ALA-TOO</span>
              </div>
              {/* Pocket pouch */}
              <div className="w-12 h-6 bg-slate-750 self-center rounded-t-sm border-t border-slate-700 flex justify-between px-1" />
            </div>
          </div>
        </div>
      );

    case "manas-bomber":
      return (
        <div className="w-full h-full bg-neutral-950 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/55" />
          <div className="w-22 h-30 bg-neutral-900 border-2 border-neutral-700 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden">
            {/* Leather textured shoulders */}
            <div className="h-8 w-full bg-black/40 flex justify-between border-b border-neutral-800">
              <span className="w-6 h-full bg-neutral-800 border-r border-neutral-700" />
              <span className="w-6 h-full bg-neutral-800 border-l border-neutral-700" />
            </div>
            {/* Zipper front */}
            <div className="absolute left-1/2 -ml-0.5 top-0 bottom-0 w-0.5 bg-neutral-500 flex flex-col justify-around">
              <span className="w-2 h-1 bg-gold-500 border border-neutral-800 left-1/2 -ml-1" />
            </div>
            {/* Sleeves decorative trims */}
            <div className="p-2 text-center relative z-10">
              <span className="inline-block text-[8px] font-display text-gold-500 bg-neutral-950 px-2 py-0.5 rounded-full border border-gold-500/20 uppercase tracking-widest leading-none">
                MANAS ETNO
              </span>
            </div>
            {/* Ribbed bottom cuff */}
            <div className="h-3 w-full bg-neutral-850 flex items-center justify-around border-t border-neutral-800">
              <span className="w-0.5 h-full bg-neutral-700" />
              <span className="w-0.5 h-full bg-neutral-700" />
              <span className="w-0.5 h-full bg-neutral-700" />
            </div>
          </div>
        </div>
      );

    case "silver-bracelet":
      return (
        <div className="w-full h-full bg-[#121212] flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/50" />
          <div className="w-24 h-24 rounded-full border-10 border-white/10 shadow-lg relative flex items-center justify-center bg-transparent">
            {/* Inner gem center */}
            <div className="w-6 h-6 rounded-md bg-emerald-800 border-2 border-white rotate-45 flex items-center justify-center shadow-md animate-pulse">
              <div className="w-2 h-2 rounded-full bg-white/70" />
            </div>
            {/* Outer чеканье dots */}
            <div className="absolute inset-0 flex items-center justify-around">
              <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
              <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-around">
              <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
              <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
            </div>
          </div>
        </div>
      );

    case "silk-scarf":
      return (
        <div className="w-full h-full bg-gradient-to-tr from-sky-950/20 via-[#121212] to-[#121212] flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          {/* Water silk curves */}
          <div className="w-24 h-36 border-4 border-white/10 rounded-lg bg-teal-900/30 relative transform rotate-12 shadow-xl flex items-center justify-center">
            <svg className="w-16 h-28 text-emerald-500/20 fill-current animate-pulse" viewBox="0 0 100 100">
              <path d="M10,0 C30,30 20,60 50,70 C70,80 80,50 90,100" />
              <circle cx="50" cy="50" r="15" className="fill-gold-500/20 text-gold-500" />
            </svg>
            <span className="absolute bottom-1 right-2 text-[8px] font-mono text-emerald-250 font-bold tracking-widest">SILK MILBERRY</span>
          </div>
        </div>
      );

    case "silk-road-cardigan":
      return (
        <div className="w-full h-full bg-emerald-950 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60" />
          <div className="w-18 h-32 bg-emerald-900 border border-gold-500/20 rounded-md relative flex flex-col justify-between overflow-hidden shadow-lg">
            {/* Camel silhouette inside screen */}
            <div className="flex-1 flex flex-col justify-end p-2 opacity-50">
              <svg className="w-10 h-10 text-gold-500/70 ml-2" fill="currentColor" viewBox="0 0 100 100">
                <path d="M20,60 C30,45 40,45 50,60 C60,45 70,45 80,60" />
                <rect x="30" y="60" width="4" height="20" />
                <rect x="45" y="60" width="4" height="20" />
                <rect x="60" y="60" width="4" height="20" />
                <rect x="75" y="60" width="4" height="20" />
              </svg>
            </div>
            
            <div className="p-1 px-2 bg-emerald-950 border-t border-gold-500/30 text-center">
              <span className="text-[6px] font-serif text-gold-200 tracking-wider">CARAVAN SILK ROAD</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full bg-slate-100 flex items-center justify-center">
          <span className="text-xs text-slate-400">No Vector</span>
        </div>
      );
  }
}

export default function ProductCard({
  product,
  currentLang,
  dict,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  const name = currentLang === "kg" ? product.nameKg : product.nameRu;
  const description = currentLang === "kg" ? product.descriptionKg : product.descriptionRu;

  return (
    <article 
      className="group bg-[#121212] rounded-2xl border border-white/10 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1"
      id={`product-card-${product.id}`}
    >
      {/* Visual stage header */}
      <div className="relative aspect-square w-full bg-[#1a1a1a] border-b border-white/10 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
        <RenderProductVector imageKey={product.image} />

        {/* Brand visual Tags */}
        {product.isBestSeller && (
          <span className="absolute top-3 left-3 bg-[#D4AF37] text-black text-[10px] sm:text-xs font-bold font-display px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
            <Sparkles className="w-3 h-3 animate-spin" />
            <span>{dict.bestseller}</span>
          </span>
        )}

        <span className="absolute top-3 right-3 bg-[#0A0A0A]/85 backdrop-blur-xs text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1 border border-white/10">
          <Star className="w-3 h-3 text-gold-500 fill-gold-500" />
          <span>{product.rating.toFixed(1)}</span>
        </span>

        {/* Hover Quick View Trigger Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            id={`view-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3 bg-[#0A0A0A] border border-white/15 hover:bg-[#D4AF37] text-white hover:text-black rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 focus:outline-hidden hover:scale-105"
            title="Жылдам көрүү / Быстрый просмотр"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Item Body details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <span className="text-[10px] tracking-widest text-[#D4AF37] font-semibold font-mono uppercase">
            {product.category === "ethno" && dict.categoryEthno}
            {product.category === "modern" && dict.categoryModern}
            {product.category === "capsule" && dict.categoryCapsule}
            {product.category === "accessories" && dict.categoryAccessories}
          </span>
          <h3 
            className="text-base sm:text-lg font-display font-semibold text-white hover:text-[#D4AF37] transition-colors mt-1 cursor-pointer line-clamp-1"
            onClick={() => onQuickView(product)}
          >
            {name}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2 font-light mt-1.5 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Pricing & shopping buttons line */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-auto">
          <div>
            <span className="block text-lg font-bold font-display text-white">
              {product.priceSom.toLocaleString()} KGS
            </span>
            <span className="block text-[10px] text-gray-500 font-mono">
              ~ {(product.priceSom * 1.05).toFixed(0)} RUB | ${(product.priceSom / 89.5).toFixed(0)} USD
            </span>
          </div>

          <button
            id={`add-to-cart-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              const defaultSize = product.sizes[0] || "M";
              onAddToCart(product, defaultSize);
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border border-white/10 hover:bg-[#D4AF37] text-white hover:text-black rounded-xl transition-all duration-300 font-medium text-xs shadow-xs hover:shadow-md cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{dict.addCart}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
