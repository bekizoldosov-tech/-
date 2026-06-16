import React, { useState } from "react";
import { Scissors, Check, Sparkles, AlertCircle, Info } from "lucide-react";
import { Dictionary, CustomGarmentConfig, Product } from "../types";
import { BASE_COLORS, EMBROIDERY_PATTERNS } from "../data";

interface ChapanBuilderProps {
  currentLang: "kg" | "ru";
  dict: Dictionary;
  onAddCustomToCart: (config: CustomGarmentConfig, finalPrice: number) => void;
}

export default function ChapanBuilder({ currentLang, dict, onAddCustomToCart }: ChapanBuilderProps) {
  const [selectedColor, setSelectedColor] = useState(BASE_COLORS[0]);
  const [selectedPattern, setSelectedPattern] = useState(EMBROIDERY_PATTERNS[0]);
  const [placement, setPlacement] = useState<"chest" | "back" | "collar" | "cuffs">("chest");
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [fabricType, setFabricType] = useState<string>("premium-velvet");
  const [success, setSuccess] = useState<boolean>(false);

  // Custom Chapan tailored order standard pricing
  const basePriceSom = 15500;
  
  const handleAddToCart = () => {
    const config: CustomGarmentConfig = {
      baseColor: {
        nameKg: selectedColor.nameKg,
        nameRu: selectedColor.nameRu,
        hex: selectedColor.hex,
      },
      pattern: {
        nameKg: selectedPattern.nameKg,
        nameRu: selectedPattern.nameRu,
        key: selectedPattern.key,
        svgPath: selectedPattern.svgPath,
      },
      location: placement,
      size: selectedSize,
      fabricType: fabricType === "premium-velvet" ? "Бархат" : "Шерсть",
    };

    onAddCustomToCart(config, basePriceSom);
    
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <section id="custom-chapan-builder" className="py-16 sm:py-24 bg-[#0A0A0A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and introduction */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[11px] text-[#D4AF37] font-bold uppercase tracking-wider">
            <Scissors className="w-3.5 h-3.5" />
            <span>Interactive Studio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            {dict.customBuilderTitle}
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed">
            {dict.customBuilderDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
          
          {/* Interactive visual model layout - LEFT */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-80 sm:w-96 p-8 bg-[#121212] border border-white/10 shadow-xl rounded-3xl flex flex-col items-center justify-between min-h-[460px]">
              
              {/* Gold status tag */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-1 text-[10px] text-[#D4AF37] font-mono tracking-widest font-semibold bg-[#1a1a1a] px-2.5 py-1 rounded-md border border-white/10">
                <Sparkles className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
                <span>bespoke render</span>
              </div>

              {/* Digital garment display outline */}
              <div className="relative w-full aspect-square flex items-center justify-center my-6 select-none">
                <div className="w-48 h-64 relative flex items-center justify-center">
                  
                  {/* Backdrop glowing corona */}
                  <div 
                    className="absolute inset-x-0 bottom-4 top-4 rounded-b-3xl opacity-20 blur-xl transition-all duration-500"
                    style={{ backgroundColor: selectedColor.hex }}
                  />

                  {/* Coat back cape outline */}
                  <div 
                    className="absolute inset-x-8 top-10 bottom-4 rounded-b-4xl transition-all duration-500 border border-[#D4AF37]/30"
                    style={{ backgroundColor: selectedColor.hex }}
                  />

                  {/* Left Sleeve */}
                  <div 
                    className="absolute left-1 top-8 w-14 h-40 rounded-b-3xl rounded-tl-full shadow-md rotate-12 origin-top border-l border-b border-[#D4AF37]/40 transition-all duration-500"
                    style={{ backgroundColor: selectedColor.hex }}
                  >
                    {/* Cuffs embroidery */}
                    {placement === "cuffs" && (
                      <div className="absolute bottom-2 inset-x-1.5 h-6 bg-[#D4AF37]/90 rounded-b-xl flex items-center justify-center text-red-950">
                        <svg className="w-4 h-4 animate-pulse text-yellow-101" fill="currentColor" viewBox="0 0 100 100">
                          <path d={selectedPattern.svgPath} />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Right Sleeve */}
                  <div 
                    className="absolute right-1 top-8 w-14 h-40 rounded-b-3xl rounded-tr-full shadow-md -rotate-12 origin-top border-r border-b border-[#D4AF37]/40 transition-all duration-500"
                    style={{ backgroundColor: selectedColor.hex }}
                  >
                    {/* Cuffs embroidery */}
                    {placement === "cuffs" && (
                      <div className="absolute bottom-2 inset-x-1.5 h-6 bg-[#D4AF37]/90 rounded-b-xl flex items-center justify-center text-red-950">
                        <svg className="w-4 h-4 animate-pulse text-yellow-101" fill="currentColor" viewBox="0 0 100 100">
                          <path d={selectedPattern.svgPath} />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Front coat body */}
                  <div 
                    className="absolute w-32 h-56 rounded-b-3xl rounded-t-lg shadow-xl border-l border-r border-b border-[#D4AF37]/65 overflow-hidden flex flex-col justify-between transition-all duration-500"
                    style={{ backgroundColor: selectedColor.hex }}
                  >
                    
                    {/* Front Lapels with variable positions */}
                    <div className="flex justify-between w-full h-16 bg-[#b8972f]/95 relative z-10">
                      <div className="w-1/2 h-full bg-[#D4AF37]/90 origin-top-left -skew-x-12 border-r border-amber-800" />
                      <div className="w-1/2 h-full bg-[#D4AF37]/90 origin-top-right skew-x-12 border-l border-amber-800" />
                      {/* Collar placement embroidery */}
                      {placement === "collar" && (
                        <div className="absolute inset-x-0 bottom-1 flex justify-around px-2">
                          <svg className="w-4 h-4 text-[#0A0A0A] fill-current" viewBox="0 0 100 100">
                            <path d={selectedPattern.svgPath} />
                          </svg>
                          <svg className="w-4 h-4 text-[#0A0A0A] fill-current" viewBox="0 0 100 100">
                            <path d={selectedPattern.svgPath} />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Central Embroidery rendering based on choices */}
                    <div className="flex-1 flex items-center justify-center p-3 relative z-10">
                      {/* Chest Embroidery */}
                      {placement === "chest" && (
                        <div className="text-[#D4AF37] border border-white/10 p-2.5 rounded-full bg-black/40 backdrop-blur-xs flex items-center justify-center">
                          <svg className="w-12 h-12 text-[#D4AF37] fill-current animate-pulse" viewBox="0 0 100 100">
                            <path d={selectedPattern.svgPath} />
                          </svg>
                        </div>
                      )}

                      {/* Back Embroidery (render mirrored or layered preview here) */}
                      {placement === "back" && (
                        <div className="relative flex flex-col items-center">
                          <span className="text-[7px] text-gold-200/40 uppercase tracking-widest block mb-1">Back side design</span>
                          <div className="text-gold-500 border border-gold-400/20 p-4 rounded-xl bg-black/40 flex items-center justify-center">
                            <svg className="w-14 h-14 text-gold-550 fill-current" viewBox="0 0 100 100">
                              <path d={selectedPattern.svgPath} />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Skirt golden line */}
                    <div className="h-6 w-full bg-[#D4AF37] flex items-center justify-center border-t border-amber-800/80 z-10">
                      <span className="text-[8px] font-semibold text-[#0A0A0A] uppercase tracking-wider font-mono">KYRGYZ COUTURE</span>
                    </div>

                  </div>
                </div>
              </div>

              {/* Specs readout */}
              <div className="w-full text-center border-t border-white/10 pt-3 flex justify-between text-xs text-gray-400">
                <span>Color: <strong className="text-white">{currentLang === "kg" ? selectedColor.nameKg : selectedColor.nameRu}</strong></span>
                <span>Size: <strong className="text-white">{selectedSize}</strong></span>
              </div>

            </div>
          </div>

          {/* Configuration controls panel - RIGHT */}
          <div className="lg:col-span-6 space-y-6 bg-[#121212] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-md text-white">
            
            {/* Color choosing area */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                1. {dict.baseColorLabel}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {BASE_COLORS.map((bc) => (
                  <button
                    key={bc.hex}
                    onClick={() => setSelectedColor(bc)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                      selectedColor.hex === bc.hex
                        ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] shadow-xs"
                        : "border-white/10 bg-[#1a1a1a] text-white hover:border-white/20"
                    }`}
                  >
                    <span 
                      className="w-5 h-5 rounded-full border border-black/10 inline-block shadow-inner shrink-0" 
                      style={{ backgroundColor: bc.hex }}
                    />
                    <span className="truncate block font-medium">
                      {currentLang === "kg" ? bc.nameKg.split(" ")[0] : bc.nameRu.split(" ")[0]}
                    </span>
                    {selectedColor.hex === bc.hex && <Check className="w-3.5 h-3.5 text-[#D4AF37] ml-auto shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Pattern chooses */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                2. {dict.patternLabel}
              </span>
              <div className="space-y-2">
                {EMBROIDERY_PATTERNS.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => setSelectedPattern(p)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                      selectedPattern.key === p.key
                        ? "border-[#D4AF37] bg-[#D4AF37]/10"
                        : "border-white/10 bg-[#1a1a1a] hover:border-white/20"
                    }`}
                  >
                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-300 flex-shrink-0">
                      <svg className="w-6 h-6 text-[#D4AF37]" fill="currentColor" viewBox="0 0 100 100">
                        <path d={p.svgPath} />
                      </svg>
                    </div>
                    <div>
                      <span className="block font-semibold text-white">
                        {currentLang === "kg" ? p.nameKg.split(" ")[0] : p.nameRu.split(" ")[0]}
                      </span>
                      <span className="block text-[10px] text-gray-400">
                        {currentLang === "kg" ? p.nameKg : p.nameRu}
                      </span>
                    </div>
                    {selectedPattern.key === p.key && <Check className="w-4 h-4 text-[#D4AF37] ml-auto" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Placement choosing */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                3. {dict.placementLabel}
              </span>
              <div className="grid grid-cols-4 gap-2 text-center">
                {([
                  { key: "chest", labelKg: "Герб", labelRu: "Грудь" },
                  { key: "back", labelKg: "Жон", labelRu: "Спина" },
                  { key: "collar", labelKg: "Жака", labelRu: "Ворот" },
                  { key: "cuffs", labelKg: "Жең", labelRu: "Рукав" }
                ] as const).map((pos) => (
                  <button
                    key={pos.key}
                    onClick={() => setPlacement(pos.key)}
                    className={`p-2 rounded-xl border text-xs font-semibold capitalize transition-all cursor-pointer ${
                      placement === pos.key
                        ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                        : "bg-[#1a1a1a] text-gray-300 border-white/10 hover:border-white/20"
                    }`}
                  >
                    {currentLang === "kg" ? pos.labelKg : pos.labelRu}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes section */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                  4. {dict.sizeLabel}
                </span>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full p-2.5 bg-[#1a1a1a] border border-white/10 rounded-xl text-xs sm:text-sm text-white font-semibold tracking-wider focus:outline-hidden focus:border-[#D4AF37] font-mono"
                >
                  <option value="S">S (46-48)</option>
                  <option value="M">M (48-50)</option>
                  <option value="L">L (50-52)</option>
                  <option value="XL">XL (52-54)</option>
                  <option value="XXL">XXL (54-56)</option>
                </select>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                  5. {currentLang === "kg" ? "Кездеме" : "Ткань"}
                </span>
                <select
                  value={fabricType}
                  onChange={(e) => setFabricType(e.target.value)}
                  className="w-full p-2.5 bg-[#1a1a1a] border border-white/10 rounded-xl text-xs sm:text-sm text-white font-semibold tracking-wider focus:outline-hidden focus:border-[#D4AF37]"
                >
                  <option value="premium-velvet">{currentLang === "kg" ? "Падышалык бархат" : "Королевский бархат"}</option>
                  <option value="fine-wool">{currentLang === "kg" ? "Табигый меринос жүнү" : "Шерсть мериноса"}</option>
                </select>
              </div>
            </div>

            {/* Custom pricing display */}
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-2">
              <div className="text-center sm:text-left">
                <span className="block text-[10px] text-gray-400 uppercase tracking-widest">Bespoke Tailoring Price</span>
                <span className="block text-xl font-bold text-white font-display">
                  {basePriceSom.toLocaleString()} KGS
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                <AlertCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>Custom orders take 5-7 working days.</span>
              </div>
            </div>

            {/* Notification triggers */}
            {success && (
              <div className="p-3 bg-[#D4AF37]/15 text-xs text-[#D4AF37] rounded-xl flex items-center gap-2 font-medium shadow-xs border border-[#D4AF37]/45 animate-pulse">
                <Check className="w-4.5 h-4.5 shrink-0" />
                <span>
                  {currentLang === "kg" 
                    ? "УРА! Сиздин жеке долбоорлонгон чапаныңыз ийгиликтүү кошулду! Чоо-жайын алуу үчүн саватчаны ачыңыз."
                    : "Индивидуальный заказ успешно собран и добавлен в корзину! Подробности в вашей корзине."}
                </span>
              </div>
            )}

            {/* Add to Cart Custom Button */}
            <button
              id="builder-add-to-cart"
              onClick={handleAddToCart}
              className="w-full py-4 bg-[#D4AF37] hover:bg-[#b8972f] text-black rounded-2xl text-sm font-bold tracking-wide transition-all shadow-md hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Scissors className="w-4 h-4" />
              <span>{dict.addToCartCustom}</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
