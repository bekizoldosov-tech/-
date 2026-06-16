import React, { useState, useEffect } from "react";
import { Sparkles, Star, ShieldCheck, Truck, RotateCcw, Award, Phone, MapPin, Instagram, HelpCircle, ChevronDown, BookOpen, Clock, Compass, Navigation, ExternalLink, Map } from "lucide-react";
import { CartItem, Product, UserReview, CustomGarmentConfig } from "./types";
import { DICTIONARIES, PRODUCTS, INITIAL_REVIEWS } from "./data";

import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import ChapanBuilder from "./components/ChapanBuilder";
import CartDrawer from "./components/CartDrawer";
import MurasStylist from "./components/MurasStylist";

export default function App() {
  const [lang, setLang] = useState<"kg" | "ru">("kg");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  // Localized reviews database
  const [reviewsDb, setReviewsDb] = useState<Record<string, UserReview[]>>(() => {
    const saved = localStorage.getItem("kiyim_store_reviews_v1");
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Active FAQ selector states for localized help accordion
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({
    0: true,
  });

  const dict = DICTIONARIES[lang];

  // Load and Save shopping cart locally from localStorage
  useEffect(() => {
    const cachedCart = localStorage.getItem("kiyim_store_cart_v1");
    if (cachedCart) {
      try {
        setCart(JSON.parse(cachedCart));
      } catch (e) {
        console.error("Local cart loading failed:", e);
      }
    }
  }, []);

  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem("kiyim_store_cart_v1", JSON.stringify(updatedCart));
  };

  // Sync reviews update
  useEffect(() => {
    localStorage.setItem("kiyim_store_reviews_v1", JSON.stringify(reviewsDb));
  }, [reviewsDb]);

  // Direct scrolls to landmarks
  const scrollToProducts = () => {
    document.getElementById("inventory-catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToBuilder = () => {
    document.getElementById("custom-chapan-builder")?.scrollIntoView({ behavior: "smooth" });
  };

  // Add normal product to Cart
  const handleAddToCart = (product: Product, size: string, quantity = 1) => {
    const cartId = `${product.id}_${size}`;
    const existingIndex = cart.findIndex((item) => item.cartId === cartId && !item.isCustom);

    if (existingIndex > -1) {
      const copy = [...cart];
      copy[existingIndex].quantity += quantity;
      saveCartToStorage(copy);
    } else {
      const newItem: CartItem = {
        cartId,
        product,
        selectedSize: size,
        quantity,
        isCustom: false,
      };
      saveCartToStorage([...cart, newItem]);
    }
  };

  // Add customized Chapan order to Cart
  const handleAddCustomToCart = (config: CustomGarmentConfig, finalPrice: number) => {
    // Generate a beautiful virtual mock product reflecting custom choices
    const customVirtualProduct: Product = {
      id: `custom_chapan_${Date.now()}`,
      nameKg: `Сиздин Жеке Чапаныңыз (${config.size})`,
      nameRu: `Ваш Индивидуальный Чапан (${config.size})`,
      category: "ethno",
      priceSom: finalPrice,
      image: "royal-chapan", // fallback SVG illustration
      descriptionKg: `Индивидуалдык заказ: негизги түсү [${config.baseColor.nameKg}], оймосу [${config.pattern.nameKg}], оймо орношу [${config.location}], кездемеси - ${config.fabricType}.`,
      descriptionRu: `Индивидуальный пошив: цвет бархата [${config.baseColor.nameRu}], узор [${config.pattern.nameRu}], положение [${config.location}], ткань - ${config.fabricType}.`,
      sizes: [config.size],
      specsKg: [`Түсү: ${config.baseColor.nameKg}`, `Оймо: ${config.pattern.nameKg}`, `Орношу: ${config.location}`, `Өлчөм: ${config.size}`],
      specsRu: [`Цвет: ${config.baseColor.nameRu}`, `Узор: ${config.pattern.nameRu}`, `Размещение: ${config.location}`, `Размер: ${config.size}`],
      rating: 5.0,
      reviewsCount: 1,
    };

    const cartId = `custom_order_${Date.now()}`;
    const item: CartItem = {
      cartId,
      product: customVirtualProduct,
      selectedSize: config.size,
      quantity: 1,
      isCustom: true,
      customConfig: config,
    };

    saveCartToStorage([...cart, item]);
    setIsCartOpen(true); // Open basket drawer to display customized orders immediately
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    const copy = cart.map((item) => {
      if (item.cartId === cartId) {
        const nextQ = item.quantity + delta;
        return { ...item, quantity: nextQ > 1 ? nextQ : 1 };
      }
      return item;
    });
    saveCartToStorage(copy);
  };

  const handleRemoveItem = (cartId: string) => {
    const copy = cart.filter((item) => item.cartId !== cartId);
    saveCartToStorage(copy);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  const handleAddReview = (productId: string, review: Omit<UserReview, "id" | "date">) => {
    const newRevObj: UserReview = {
      ...review,
      id: `rev_${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
    };

    setReviewsDb((prev) => {
      const currentPrReviews = prev[productId] || [];
      return {
        ...prev,
        [productId]: [newRevObj, ...currentPrReviews],
      };
    });
  };

  // Filter logic: text search query + category select
  const filteredProducts = PRODUCTS.filter((item) => {
    const name = lang === "kg" ? item.nameKg : item.nameRu;
    const desc = lang === "kg" ? item.descriptionKg : item.descriptionRu;
    const matchesSearch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleFaq = (index: number) => {
    setFaqOpen((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="min-h-screen bg-neutral-50/50 flex flex-col font-sans selection:bg-gold-200">
      
      {/* Upper Promotional ribbon */}
      <div className="bg-emerald-950 text-gold-100 text-xs py-2 px-4 text-center border-b border-gold-500/10 font-mono tracking-wider flex justify-center items-center gap-2">
        <Truck className="w-3.5 h-3.5 text-gold-500 animate-bounce" />
        <span>
          {lang === "kg" 
            ? "АКЫСЫЗ ЖЕТКИРҮҮ: Бишкек ичинде 5000 сомдон жогору заказ кылганда акысыз!" 
            : "БЕСПЛАТНАЯ ДОСТАВКА: По Бишкеку бесплатно при заказах от 5000 сомов!"}
        </span>
      </div>

      {/* Multilingual Nav Header */}
      <Header
        currentLang={lang}
        setLang={setLang}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        dict={dict}
        scrollToBuilder={scrollToBuilder}
        scrollToProducts={scrollToProducts}
      />

      {/* Cinematic Hero */}
      <Hero
        dict={dict}
        currentLang={lang}
        onExploreClick={scrollToProducts}
        onCustomClick={scrollToBuilder}
      />

      {/* Value badges banner */}
      <div className="bg-white border-b border-gold-50 py-8 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3.5">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-950 shadow-xs shrink-0">
                <Truck className="w-6 h-6 text-gold-600" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-semibold text-emerald-950">
                  {lang === "kg" ? "Тез Жеткирүү" : "Быстрая Доставка"}
                </h4>
                <p className="text-xs text-slate-450 font-light">
                  {lang === "kg" ? "1-3 күндүн ичинде бүт КР боюнча" : "1-3 дня по всей республике"}
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3.5 border-l-0 lg:border-l border-slate-100 lg:pl-6">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-950 shadow-xs shrink-0">
                <ShieldCheck className="w-6 h-6 text-gold-600" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-semibold text-emerald-950">
                  {lang === "kg" ? "Тастыкталган Сапат" : "Проверенное Качество"}
                </h4>
                <p className="text-xs text-slate-450 font-light">
                  {lang === "kg" ? "100% накта жүн жана жибек" : "100% натуральная шерсть и шелк"}
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3.5 border-l-0 lg:border-l border-slate-100 lg:pl-6">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-950 shadow-xs shrink-0">
                <RotateCcw className="w-6 h-6 text-gold-600" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-semibold text-emerald-950">
                  {lang === "kg" ? "14 Күндө Кайтаруу" : "Возврат за 14 Дней"}
                </h4>
                <p className="text-xs text-slate-450 font-light">
                  {lang === "kg" ? "Медициналык эмес жеңил алмашуу" : "Легкий обмен неподошедших вещей"}
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3.5 border-l-0 lg:border-l border-slate-100 lg:pl-6">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-950 shadow-xs shrink-0">
                <Award className="w-6 h-6 text-gold-600" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-semibold text-emerald-950">
                  {lang === "kg" ? "Кол Өнөрчүлүк Салты" : "Наследие Чеканки"}
                </h4>
                <p className="text-xs text-slate-450 font-light">
                  {lang === "kg" ? "Ар бир саймада жашыруун маани" : "Тайный узор на каждом шве"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Catalog Showcase */}
      <main id="inventory-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 flex-1">
        
        {/* Catalog Header */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-gold-100 pb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-emerald-950 tracking-tight">
              {dict.allProducts}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-light">
              {lang === "kg" ? "Сиз үчүн атайын чогултулган мыкты кийимдер коллекциясы" : "Эксклюзивная коллекция премиальной одежды, созданная вручную"}
            </p>
          </div>

          {/* Quick Categories filter */}
          <div className="flex flex-wrap gap-2.5">
            {[
              { key: "all", label: dict.filterAll },
              { key: "ethno", label: dict.categoryEthno.split(" ")[1] || "Этно" },
              { key: "modern", label: dict.categoryModern.split(" ")[1] || "Кэжуал" },
              { key: "capsule", label: dict.categoryCapsule.split(" ")[1] || "Капсула" },
              { key: "accessories", label: dict.categoryAccessories || "Аксессуары" },
            ].map((cat) => (
              <button
                key={cat.key}
                id={`cat-filter-${cat.key}`}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? "bg-emerald-950 text-gold-100 shadow-sm"
                    : "bg-white text-slate-650 hover:bg-slate-50 border border-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-2 border border-dashed border-slate-200 rounded-3xl">
            <span className="text-slate-400">🔍</span>
            <p className="text-slate-500 font-light">
              {lang === "kg" ? "Издөө боюнча эч кандай кийим табылган жок." : "По вашему запросу товаров не найдено."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                currentLang={lang}
                dict={dict}
                onQuickView={setQuickViewProduct}
                onAddToCart={(prod, sz) => handleAddToCart(prod, sz)}
              />
            ))}
          </div>
        )}

      </main>

      {/* Interactive Bespoke Chapan builder */}
      <ChapanBuilder
        currentLang={lang}
        dict={dict}
        onAddCustomToCart={handleAddCustomToCart}
      />

      {/* Informational Size chart & Custom guide */}
      <section className="py-16 bg-white border-b border-gold-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Embedded Size charts - LEFT */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5.5 h-5.5 text-gold-650" />
                <h3 className="text-xl font-display font-bold text-emerald-950">
                  {lang === "kg" ? "Өлчөмдөр Таблицасы" : "Таблица Размеров Kiyim Store"}
                </h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {lang === "kg" 
                  ? "Кийимдин кооздалып жарашуусу өлчөмгө түздөн-түз көз каранды. Биздин улуттук стандарт өлчөмдөр заманбап европалык торго ылайыкталган." 
                  : "Правильно подобранный размер обеспечивает превосходную роскошную посадку. Наши этно-изделия соответствуют стандартной европейской размерной сетке."}
              </p>

              <div className="overflow-hidden border border-slate-200 rounded-2xl shadow-xs">
                <table className="min-w-full text-xs text-slate-650 font-normal">
                  <thead className="bg-slate-50 text-slate-500 uppercase font-bold tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="p-3 text-left">Размер</th>
                      <th className="p-3 text-left">KG/RU размер</th>
                      <th className="p-3 text-left">Обхват Груди (см)</th>
                      <th className="p-3 text-left">Рост (см)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-emerald-950">XS</td>
                      <td className="p-3">44</td>
                      <td className="p-3">86-89</td>
                      <td className="p-3">160-168</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-emerald-950">S</td>
                      <td className="p-3">46</td>
                      <td className="p-3">90-93</td>
                      <td className="p-3">164-172</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-emerald-950">M</td>
                      <td className="p-3">48</td>
                      <td className="p-3">94-97</td>
                      <td className="p-3">168-178</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-emerald-950">L</td>
                      <td className="p-3">50</td>
                      <td className="p-3">98-101</td>
                      <td className="p-3">172-184</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-emerald-950">XL</td>
                      <td className="p-3">52</td>
                      <td className="p-3">102-105</td>
                      <td className="p-3">176-189</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-emerald-950">XXL</td>
                      <td className="p-3">54</td>
                      <td className="p-3">106-110</td>
                      <td className="p-3">180-195</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Localized FAQ Accordion - RIGHT */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5.5 h-5.5 text-gold-650" />
                <h3 className="text-xl font-display font-bold text-emerald-950">
                  {lang === "kg" ? "Көп Берилүүчү Суроолор" : "Часто Задаваемые Вопросы"}
                </h3>
              </div>

              <div className="space-y-3">
                {[
                  {
                    qKg: "Жеке заказ боюнча чапандардын тигилүү мөөнөтү канча?",
                    qRu: "Каковы сроки пошива этно-чапана на заказ?",
                    aKg: "Чапан дизайнеринде тандалган узорлорду жана өлчөмдөрдү кошкондон соң, биздин уздар 5 жумушчу күндүн ичинде колго тигип, дарегиңизге жеткирип беришет.",
                    aRu: "После подтверждения сборки в конструкторе наши мастера приступают к раскрою вручную. Пошив занимает в среднем от 5 до 7 рабочих дней в зависимости от сложности саймы."
                  },
                  {
                    qKg: "Материалдардын сапатына кандай кепилдик бар?",
                    qRu: "Какое качество велюра и бархата используется?",
                    aKg: "Биз Кореялык падышалык бархатты жана 100% накта жибек кездемесин гана колдонобуз. Бардык тигиштер профессионалдуу ателье деңгээлинде көзөмөлдөнөт.",
                    aRu: "Мы используем эксклюзивный корейский королевский бархат с высокой плотностью ворса и натуральный шелк малбери для подкладки. Это дает роскошные тактильные ощущения и гарантирует долговечность."
                  },
                  {
                    qKg: "WhatsApp аркылуу заказ кылуу коопсузбу?",
                    qRu: "Безопасно ли заказывать через WhatsApp?",
                    aKg: "Ооба, Кыргызстанда бул эң тез жана коопсуз жол. Менеджер сиз менен байланышып, өлчөмүн кайталап тактайт жана жеткирүүнү ыңгайлуу уюштурат.",
                    aRu: "Да, это самый оперативный канал в KG. Менеджер сразу получает детализированную спецификацию, перезванивает вам для контрольного замера и высылает трек-код доставки."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left p-4 flex items-center justify-between font-semibold text-xs sm:text-sm text-emerald-950 focus:outline-hidden hover:bg-slate-100/60 transition-colors"
                    >
                      <span>{lang === "kg" ? item.qKg : item.qRu}</span>
                      <ChevronDown className={`w-4 h-4 text-gold-600 transition-transform ${faqOpen[idx] ? "rotate-180" : ""}`} />
                    </button>
                    {faqOpen[idx] && (
                      <div className="p-4 pt-1 text-slate-500 text-xs font-light leading-relaxed border-t border-slate-200/50 bg-white">
                        {lang === "kg" ? item.aKg : item.aRu}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2GIS Map and Store GPS Locations Section */}
      <section className="py-16 bg-[#0E0E0E] border-[#D4AF37]/10 border-t border-b text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-[#2CBA00]/10 border border-[#2CBA00]/30 px-3 py-1 rounded-full text-[11px] text-[#2CBA00] font-bold uppercase tracking-wider font-mono">
              <Map className="w-3.5 h-3.5" />
              <span>2GIS КАРТА & ДАРЕКТЕР</span>
            </div>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight">
              {lang === "kg" ? "Бизди 2GIS куралы аркылуу табыңыз" : "Найдите нас на картах 2GIS"}
            </h2>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              {lang === "kg" 
                ? "Бишкек шаарындагы биздин даректерге эң кыска жана ыңгайлуу жолду 2GIS аркылуу түзүңүз" 
                : "Проложите удобный и быстрый маршрут пешком или на авто до наших салонов в Бишкеке через 2GIS"}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Card 1: ЦУМ Айчүрөк */}
            <div className="bg-[#121212] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-md border border-[#D4AF37]/20">
                    {lang === "kg" ? "Борбордук дүкөн" : "Центральный магазин"}
                  </span>
                  <div className="flex gap-1.5 text-[11px] text-gray-500 font-mono">
                    <span>42.8767° N</span>
                    <span>•</span>
                    <span>74.6133° E</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                    <span>ЦУМ «Айчүрөк»</span>
                  </h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    <strong>{lang === "kg" ? "Дарек:" : "Адрес:"}</strong> {lang === "kg" ? "Бишкек шаары, Чүй проспектиси 155, 3-кабат, Этно-бөлүм" : "г. Бишкек, Чуйский проспект 155, 3 этаж, Отдел Этно"}
                  </p>
                </div>

                {/* Simulated stylized street vector map for premium look */}
                <div className="relative h-32 bg-[#181818] border border-white/5 rounded-2xl overflow-hidden flex items-center justify-center">
                  {/* Styled vector grid and path */}
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
                  {/* Streets */}
                  <div className="absolute top-1/2 left-0 right-0 h-4 bg-white/5 -translate-y-1/2 transform -rotate-2" />
                  <div className="absolute left-1/3 top-0 bottom-0 w-4 bg-white/5" />
                  
                  {/* Street Labels */}
                  <span className="absolute left-4 top-2 text-[8px] text-gray-650 font-mono tracking-widest">SOVETSKAYA ST.</span>
                  <span className="absolute right-4 bottom-4 text-[8px] text-gray-650 font-mono tracking-widest">CHUY AVE.</span>
                  
                  {/* TSUM Marker */}
                  <div className="absolute top-1/2 left-1/2 -translate-y-8 -translate-x-4 flex flex-col items-center">
                    <span className="absolute -top-1 px-1.5 py-0.5 bg-[#2CBA00] text-[8px] rounded-md font-bold text-white shadow-md animate-bounce">TSUM</span>
                    <div className="w-3 h-3 bg-[#2CBA00] rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5 border-t border-white/5 pt-5 text-xs text-gray-300">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{lang === "kg" ? "Иштөө убактысы: Күн сайын 10:00 - 22:00" : "Время работы: Ежедневно с 10:00 до 22:00"}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Compass className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      {lang === "kg" 
                        ? "Багыт: Борбордук эскалатор менен 3-кабатка көтөрүлгөндө оң канатта этно-салондор бөлмөсү" 
                        : "Ориентир: При подъеме по центраческому эскалатору на 3 этаж, правое крыло с сияющими этно-бутиками"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>+996 (700) 123-456 (ЦУМ)</span>
                  </div>
                </div>
              </div>

              {/* 2GIS Buttons */}
              <div className="mt-4 pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://2gis.kg/bishkek/geo/70030076161476104"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#2CBA00] hover:bg-[#25a300] text-white font-bold text-xs tracking-wide shadow-lg shadow-[#2CBA00]/10 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <Navigation className="w-4 h-4 text-white" />
                  <span>{lang === "kg" ? "ЦУМды 2GIS картасынан ачуу" : "Открыть ЦУМ в 2GIS"}</span>
                </a>
                <a
                  href="https://2gis.kg/bishkek/firm/70030076161476104?m=74.613317%2C42.876799%2F16"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs text-gray-300 hover:text-white transition-all font-medium"
                >
                  <span>{lang === "kg" ? "Маршрут куруу" : "Маршрут"}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Card 2: Dordoi Plaza 2 */}
            <div className="bg-[#121212] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-md border border-[#D4AF37]/20">
                    {lang === "kg" ? "Мурас Студиясы" : "Студия Мурас"}
                  </span>
                  <div className="flex gap-1.5 text-[11px] text-gray-500 font-mono">
                    <span>42.8725° N</span>
                    <span>•</span>
                    <span>74.6163° E</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                    <span>Dordoi Plaza 2</span>
                  </h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    <strong>{lang === "kg" ? "Дарек:" : "Адрес:"}</strong> {lang === "kg" ? "Бишкек шаары, Ибраимов көчөсү 115, 2-кабат, Мурас студио" : "г. Бишкек, ул. Ибраимова 115, 2 этаж, Студия Мурас"}
                  </p>
                </div>

                {/* Simulated stylized street vector map for premium look */}
                <div className="relative h-32 bg-[#181818] border border-white/5 rounded-2xl overflow-hidden flex items-center justify-center">
                  {/* Styled vector grid and path */}
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
                  {/* Streets */}
                  <div className="absolute top-1/2 left-0 right-0 h-4 bg-white/5 -translate-y-1/2" />
                  <div className="absolute left-1/2 top-0 bottom-0 w-4 bg-white/5" />
                  
                  {/* Street Labels */}
                  <span className="absolute left-2 top-4 text-[8px] text-gray-650 font-mono tracking-widest">IBRAIMOVA ST.</span>
                  <span className="absolute right-4 bottom-2 text-[8px] text-gray-650 font-mono tracking-widest">CHUY ST.</span>
                  
                  {/* Plaza Marker */}
                  <div className="absolute top-1/2 left-1/2 -translate-y-6 -translate-x-12 flex flex-col items-center">
                    <span className="absolute -top-1 px-1.5 py-0.5 bg-[#2CBA00] text-[8px] rounded-md font-bold text-white shadow-md animate-bounce">PLAZA</span>
                    <div className="w-3 h-3 bg-[#2CBA00] rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5 border-t border-white/5 pt-5 text-xs text-gray-300">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{lang === "kg" ? "Иштөө убактысы: Күн сайын 10:00 - 22:00" : "Время работы: Ежедневно с 10:00 до 22:00"}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Compass className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      {lang === "kg" 
                        ? "Багыт: Dordoi Plaza 2 соода борборунун экинчи кабатында, ресторандар зонасына жакын" 
                        : "Ориентир: Живописная арт-зона Dordoi Plaza 2, второй этаж, ориентир рядом с ресторанной галереей"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>+996 (700) 987-654 (Plaza)</span>
                  </div>
                </div>
              </div>

              {/* 2GIS Buttons */}
              <div className="mt-4 pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://2gis.kg/bishkek/geo/70000001032338146"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#2CBA00] hover:bg-[#25a300] text-white font-bold text-xs tracking-wide shadow-lg shadow-[#2CBA00]/10 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <Navigation className="w-4 h-4 text-white" />
                  <span>{lang === "kg" ? "Dordoi Plazaны 2GISте ачуу" : "Открыть Plaza в 2GIS"}</span>
                </a>
                <a
                  href="https://2gis.kg/bishkek/firm/70000001032338146?m=74.616335%2C42.872583%2F16"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs text-gray-300 hover:text-white transition-all font-medium"
                >
                  <span>{lang === "kg" ? "Маршрут куруу" : "Маршрут"}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer component */}
      <footer className="bg-emerald-955 text-white border-t border-emerald-900 pt-16 pb-8 bg-[#012019]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-emerald-900 pb-12">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <span className="block text-2xl font-display font-medium tracking-wide text-gold-500">
                {dict.storeName}
              </span>
              <p className="text-xs text-gold-100/70 font-light leading-relaxed max-w-sm">
                {lang === "kg" 
                  ? "Кыргыздын кылымдык маданий кооздугун заманбап европалык мода тренддери менен айкалыштырган премиум класс бренд дүкөнү. Биздин ар бир кардарыбыз улуттук сыймыктын ээси." 
                  : "Премиальный бутик этно-одежды, объединяющий глубокое кыргызское достояние веков с силуэтами современного городского гардероба. Шьем с любовью у подножия гор."}
              </p>
              
              <div className="flex gap-4.5 pt-2 text-gold-250">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold-500 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#phone" className="hover:text-gold-500 transition-colors flex items-center gap-1.5 text-xs">
                  <Phone className="w-4 h-4" />
                  <span>+996 700 123 456</span>
                </a>
              </div>
            </div>

            {/* Locations Column */}
            <div className="md:col-span-4 space-y-3.5">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-500">
                {lang === "kg" ? "Биздин даректер (Бишкек)" : "Брендовые Салоны (Бишкек)"}
              </h4>
              <div className="space-y-3 text-xs text-gold-100/80 font-light leading-tight">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
                  <p>
                    <strong>ЦУМ Айчүрөк</strong><br />
                    {lang === "kg" ? "Чүй проспектиси 155, 3-кабат, Этно-бөлүм" : "Чуйский проспект 155, 3 этаж, Отдел Этно"}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
                  <p>
                    <strong>Dordoi Plaza 2</strong><br />
                    {lang === "kg" ? "Ибраимов көчөсү 115, 2-кабат, Мурас студио" : "Ул. Ибраимова 115, 2 этаж, Студия Мурас"}
                  </p>
                </div>
              </div>
            </div>

            {/* Support Call center */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-500">
                {lang === "kg" ? "Байланыш борбору" : "Контакты и Поддержка"}
              </h4>
              <p className="text-xs text-gold-100/60 font-light">
                {lang === "kg" ? "Суроолоруңуз калдыбы? Бизге түздөн-түз чалыңыз же жазыңыз:" : "Остались вопросы? Мы на связи круглосуточно по мобильной линии в KG:"}
              </p>
              <div className="pt-2 text-center sm:text-left">
                <span className="block text-lg font-bold font-display text-gold-500">
                  +996 (700) 123-456
                </span>
                <span className="block text-[10px] text-gold-100/50">
                  Daily from 10:00 to 22:00
                </span>
              </div>
            </div>

          </div>

          {/* Copyright ribbon */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between text-[11px] text-gold-100/40 font-light">
            <p>
              © {new Date().getFullYear()} {dict.storeName}. All rights reserved under Kyrgyz Republic Retail Code.
            </p>
            <p className="mt-2 sm:mt-0">
              Made in Kyrgyzstan with pride and devotion.
            </p>
          </div>
        </div>
      </footer>

      {/* Muras AI Personal Stylist floating chat assist assistant */}
      <MurasStylist
        currentLang={lang}
        dict={dict}
      />

      {/* Cart Basket Drawer Sliding panel overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        dict={dict}
        currentLang={lang}
      />

      {/* Detailed Product Modal quick-view overlay layers */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        currentLang={lang}
        dict={dict}
        onAddToCart={(prod, sz, q) => handleAddToCart(prod, sz, q)}
        reviews={quickViewProduct ? (reviewsDb[quickViewProduct.id] || []) : []}
        onAddReview={handleAddReview}
      />

    </div>
  );
}
