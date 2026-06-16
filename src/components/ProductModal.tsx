import React, { useState } from "react";
import { X, Star, Heart, Check, Plus, Minus, Shield, Sparkles } from "lucide-react";
import { Product, Dictionary, UserReview } from "../types";
import { RenderProductVector } from "./ProductCard";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  currentLang: "kg" | "ru";
  dict: Dictionary;
  onAddToCart: (p: Product, size: string, quantity: number) => void;
  reviews: UserReview[];
  onAddReview: (productId: string, review: Omit<UserReview, "id" | "date">) => void;
}

export default function ProductModal({
  product,
  onClose,
  currentLang,
  dict,
  onAddToCart,
  reviews,
  onAddReview,
}: ProductModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "M");
  const [quantity, setQuantity] = useState<number>(1);
  const [favorite, setFavorite] = useState<boolean>(false);
  const [reviewName, setReviewName] = useState<string>("");
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>("");
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  const name = currentLang === "kg" ? product.nameKg : product.nameRu;
  const description = currentLang === "kg" ? product.descriptionKg : product.descriptionRu;
  const specs = currentLang === "kg" ? product.specsKg : product.specsRu;

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    onAddReview(product.id, {
      userName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      lang: currentLang,
    });

    setReviewName("");
    setReviewComment("");
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      id="product-modal-backdrop"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col md:flex-row transform scale-100 opacity-100 transition-all duration-300 max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible"
        onClick={(e) => e.stopPropagation()}
        id="product-modal-container"
      >
        {/* Close Button absolute */}
        <button
          onClick={onClose}
          id="modal-close-btn"
          className="absolute right-4 top-4 z-10 p-2 rounded-full bg-white/80 hover:bg-slate-100 text-slate-700 hover:text-red-600 transition-all shadow-xs"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Left Image display */}
        <div className="w-full md:w-1/2 bg-slate-50 min-h-[250px] md:min-h-[480px] border-r border-slate-100 flex items-center justify-center relative p-8">
          <div className="w-64 sm:w-80 h-80 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
            <RenderProductVector imageKey={product.image} />
          </div>

          <button
            onClick={() => setFavorite(!favorite)}
            className="absolute left-6 bottom-6 p-3 rounded-full bg-white text-slate-400 hover:text-red-500 hover:scale-110 transition-all shadow-md border border-slate-100"
          >
            <Heart className={`w-5 h-5 transition-colors ${favorite ? "fill-red-500 text-red-500" : ""}`} />
          </button>
        </div>

        {/* Product Right content */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col max-h-[85vh] md:max-h-[90vh] overflow-y-auto">
          {/* Header section */}
          <div>
            <span className="inline-block bg-gold-50 text-gold-700 text-[10px] font-bold font-mono tracking-widest px-3 py-1 rounded-md uppercase">
              {product.category === "ethno" && dict.categoryEthno}
              {product.category === "modern" && dict.categoryModern}
              {product.category === "capsule" && dict.categoryCapsule}
              {product.category === "accessories" && dict.categoryAccessories}
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-emerald-950 mt-2">
              {name}
            </h2>

            {/* Rating count star */}
            <div className="flex items-center gap-1.5 mt-1">
              <div className="flex text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-gold-500 text-gold-500"
                        : "text-slate-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {product.rating.toFixed(1)} ({product.reviewsCount + reviews.length} {currentLang === "kg" ? "пикир" : "отзывов"})
              </span>
            </div>
          </div>

          {/* Pricing area */}
          <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 my-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-display text-emerald-950">
                {(product.priceSom * quantity).toLocaleString()} KGS
              </span>
              <span className="text-xs text-slate-400 font-mono">
                ~ {((product.priceSom * quantity) * 1.05).toFixed(0)} RUB | ${((product.priceSom * quantity) / 89.5).toFixed(0)} USD
              </span>
            </div>
            <p className="text-xs text-slate-500 font-light leading-relaxed mt-2">
              {description}
            </p>
          </div>

          {/* Sizing choosing section */}
          {product.sizes.length > 0 && product.sizes[0] !== "One Size" && (
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                {dict.sizeSelect}
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    id={`size-btn-${s}`}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold tracking-wider transition-all cursor-pointer ${
                      selectedSize === s
                        ? "bg-emerald-950 text-gold-100 border-emerald-950 shadow-sm"
                        : "bg-white text-slate-600 border-slate-200 hover:border-gold-500"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Specs Details */}
          <div className="space-y-2 my-4">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              {dict.specifications}
            </span>
            <ul className="text-xs text-slate-600 space-y-1.5 pl-4 list-disc font-light">
              {specs.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>

          {/* Trust Highlights */}
          <div className="py-2.5 px-3 bg-gold-50/50 border border-gold-200/45 rounded-xl flex items-center gap-2.5 mb-4 max-w-md">
            <Shield className="w-4 h-4 text-gold-500" />
            <span className="text-[10px] text-gold-700 leading-normal">
              {currentLang === "kg" 
                ? "Расмий кепилдик. КР фабрикаларындагы жогорку сапат. 14 күндүн ичинде кайтаруу же алмаштыруу."
                : "Официальная гарантия. Строгий контроль качества швов. Возможность обмена/возврата в течение 14 дней."}
            </span>
          </div>

          {/* Add to Cart Actions */}
          <div className="flex items-center gap-4 border-t border-slate-100 pt-4">
            {/* Quantity counters */}
            <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
              <button
                onClick={handleDecrement}
                className="p-1.5 text-slate-500 hover:text-emerald-900 transition-colors focus:outline-hidden"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3.5 text-sm font-bold text-slate-800 font-mono">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="p-1.5 text-slate-500 hover:text-emerald-900 transition-colors focus:outline-hidden"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              id="modal-add-to-cart-btn"
              onClick={() => {
                onAddToCart(product, selectedSize, quantity);
                onClose();
              }}
              className="flex-1 py-3.5 px-6 rounded-xl bg-emerald-950 hover:bg-gold-500 text-white hover:text-emerald-950 font-bold text-sm tracking-wide transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>{dict.addCart}</span>
            </button>
          </div>

          {/* Review form list */}
          <div className="border-t border-slate-100 mt-6 pt-5">
            <h4 className="text-sm font-semibold tracking-wide text-emerald-950 flex items-center gap-1.5">
              <span>{dict.reviews}</span>
              <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-mono font-medium">
                {reviews.length}
              </span>
            </h4>

            {/* List existing reviews */}
            <div className="space-y-4 my-4 max-h-48 overflow-y-auto pr-1">
              {reviews.length === 0 ? (
                <p className="text-xs text-slate-400 italic">
                  {currentLang === "kg" ? "Пикирлер бош. Сиз биринчи калтырыңыз!" : "Отзывов на этот товар пока нет. Будьте первыми!"}
                </p>
              ) : (
                reviews.map((r) => (
                  <div key={r.id} className="p-3 bg-slate-50 border border-slate-200/50 rounded-xl space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800">{r.userName}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{r.date}</span>
                    </div>
                    <div className="flex gap-0.5 text-gold-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < r.rating ? "fill-gold-500 font-bold" : "text-slate-200"}`} />
                      ))}
                    </div>
                    <p className="text-slate-600 font-light leading-relaxed">{r.comment}</p>
                  </div>
                ))
              )}
            </div>

            {/* Write a review Form */}
            <form onSubmit={handleSubmitReview} className="space-y-3 bg-slate-50 p-4 border border-slate-200/70 rounded-2xl">
              <span className="block text-xs font-bold text-slate-700">
                {dict.writeReview}
              </span>
              
              <div className="grid grid-cols-2 gap-3">
                {/* User Input Name */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{dict.yourName}</label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-gold-500"
                  />
                </div>

                {/* Stars choosing */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{dict.ratingLabel}</label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-md text-xs focus:outline-hidden font-mono"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
                    <option value={4}>⭐⭐⭐⭐ (4)</option>
                    <option value={3}>⭐⭐⭐ (3)</option>
                    <option value={2}>⭐⭐ (2)</option>
                    <option value={1}>⭐ (1)</option>
                  </select>
                </div>
              </div>

              {/* Msg input */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{dict.reviews.split(" ")[0]} Text</label>
                <textarea
                  required
                  rows={2}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder={dict.commentPlaceholder}
                  className="w-full p-2 bg-white border border-slate-200 rounded-md text-xs focus:outline-hidden focus:border-gold-500"
                />
              </div>

              {reviewSuccess && (
                <div className="p-2 bg-emerald-50 text-[10px] text-emerald-800 rounded-lg flex items-center gap-1 font-medium shadow-xs">
                  <Check className="w-3.5 h-3.5" />
                  <span>{currentLang === "kg" ? "Пикириңиз ийгиликтүү кошулду!" : "Ваш отзыв успешно опубликован!"}</span>
                </div>
              )}

              <button
                type="submit"
                id="submit-review-btn"
                className="w-full py-2 bg-slate-800 hover:bg-emerald-950 text-white rounded-lg text-xs font-semibold tracking-wide transition-all"
              >
                {dict.submitReview}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
