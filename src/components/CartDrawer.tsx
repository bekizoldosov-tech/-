import React, { useState } from "react";
import { X, Trash2, Plus, Minus, MessageSquare, Phone, MapPin, User, Check, Send, Sparkles } from "lucide-react";
import { CartItem, Dictionary } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  dict: Dictionary;
  currentLang: "kg" | "ru";
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  dict,
  currentLang,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.priceSom * item.quantity, 0);
  
  // Set delivery cost: Free inside Bishkek, 300 KGS elsewhere
  const deliveryCost = subtotal > 10000 ? 0 : subtotal === 0 ? 0 : 300; 
  const total = subtotal + deliveryCost;

  // Prefill dynamic WhatsApp text for order placement
  const generateWhatsAppMessage = () => {
    let text = `${dict.whatsappMessageHeader}\n\n`;
    
    cartItems.forEach((item, index) => {
      const name = currentLang === "kg" ? item.product.nameKg : item.product.nameRu;
      text += `*${index + 1}. ${name}*\n`;
      text += `   • ${dict.sizeLabel}: ${item.selectedSize}\n`;
      text += `   • ${currentLang === "kg" ? "Саны" : "Количество"}: ${item.quantity} шт.\n`;
      text += `   • ${currentLang === "kg" ? "Баасы" : "Цена"}: ${(item.product.priceSom * item.quantity).toLocaleString()} KGS\n`;
      
      if (item.isCustom && item.customConfig) {
        text += `   • _Индивидуалдуу долбоору:_\n`;
        text += `     - Түсү: ${currentLang === "kg" ? item.customConfig.baseColor.nameKg : item.customConfig.baseColor.nameRu}\n`;
        text += `     - Оймо: ${currentLang === "kg" ? item.customConfig.pattern.nameKg : item.customConfig.pattern.nameRu}\n`;
        text += `     - Жайгашуусу: ${item.customConfig.location}\n`;
        text += `     - Кездеме: ${item.customConfig.fabricType}\n`;
      }
      text += `\n`;
    });

    text += `*${dict.subtotal}:* ${subtotal.toLocaleString()} KGS\n`;
    text += `*${currentLang === "kg" ? "Жеткирүү" : "Доставка"}:* ${deliveryCost === 0 ? "Акысыз" : `${deliveryCost} KGS`}\n`;
    text += `*${dict.total}:* ${total.toLocaleString()} KGS\n\n`;

    if (customerName.trim()) text += `👤 *${dict.orderFormName}:* ${customerName}\n`;
    if (customerPhone.trim()) text += `📞 *${dict.orderFormPhone}:* ${customerPhone}\n`;
    if (deliveryAddress.trim()) text += `📍 *${dict.orderFormDelivery}:* ${deliveryAddress}\n`;

    return encodeURIComponent(text);
  };

  const handleSimulateCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !deliveryAddress) return;

    setOrderCompleted(true);
    setTimeout(() => {
      // Clear out cart and close after delay
      onClearCart();
      setOrderCompleted(false);
      setCheckoutOpen(false);
      onClose();
    }, 5000);
  };

  const whatsAppUrl = `https://wa.me/996700123456?text=${generateWhatsAppMessage()}`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      {/* Drawer overlay closer backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer content frame */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto">
        
        {/* Header container */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-500 animate-spin" />
            <h3 className="text-lg font-display font-semibold text-emerald-950">
              {dict.cartTitle}
            </h3>
            <span className="text-xs bg-gold-100 text-gold-800 px-2 py-0.5 rounded-full font-mono font-bold">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-500 hover:text-red-500 hover:bg-slate-100 transition-all focus:outline-hidden"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Item lists scroll area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200">
                <X className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-sm text-slate-400 font-light max-w-xs">
                {dict.emptyCart}
              </p>
            </div>
          ) : (
            cartItems.map((item) => {
              const name = currentLang === "kg" ? item.product.nameKg : item.product.nameRu;
              return (
                <div 
                  key={item.cartId} 
                  className={`p-4 rounded-2xl border transition-all flex gap-3.5 relative ${
                    item.isCustom ? "bg-gold-50/30 border-gold-300/40" : "bg-slate-50/60 border-slate-200/60"
                  }`}
                >
                  {/* Action delete absolute item */}
                  <button
                    onClick={() => onRemoveItem(item.cartId)}
                    className="absolute top-3 right-3 text-slate-400 hover:text-red-600 transition-colors p-1"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex-1 space-y-2">
                    <div>
                      {item.isCustom && (
                        <span className="inline-block bg-gold-550/10 text-gold-700 text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider mb-1">
                          {currentLang === "kg" ? "Жеке тигүү" : "Ателье Индивидуал"}
                        </span>
                      )}
                      <h4 className="text-sm font-semibold text-emerald-950 pr-6 truncate">
                        {name}
                      </h4>
                      <p className="text-xs text-slate-400">
                        {dict.sizeLabel}: <strong className="text-slate-800 font-mono">{item.selectedSize}</strong>
                      </p>
                    </div>

                    {/* Beautiful config summary details if bespoke tailored and custom */}
                    {item.isCustom && item.customConfig && (
                      <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] text-slate-500 bg-white/70 p-2.5 rounded-lg border border-gold-200/50">
                        <span>{currentLang === "kg" ? "Түсү:" : "Цвет:"} <strong>{currentLang === "kg" ? item.customConfig.baseColor.nameKg.split(" ")[0] : item.customConfig.baseColor.nameRu.split(" ")[0]}</strong></span>
                        <span>{currentLang === "kg" ? "Оймо:" : "Узор:"} <strong className="capitalize">{item.customConfig.pattern.key.split("-")[0]}</strong></span>
                        <span>{currentLang === "kg" ? "Орношу:" : "Куда:"} <strong className="capitalize">{item.customConfig.location}</strong></span>
                        <span>{currentLang === "kg" ? "Кездеме:" : "Ткань:"} <strong>{item.customConfig.fabricType}</strong></span>
                      </div>
                    )}

                    {/* Quantity modifier controls & individual price row */}
                    <div className="flex justify-between items-center pt-2">
                      <div className="flex items-center border border-slate-200 rounded-lg bg-white p-0.5 shrink-0">
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, -1)}
                          className="p-1 text-slate-400 hover:text-emerald-950"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-slate-800 font-mono">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, 1)}
                          className="p-1 text-slate-400 hover:text-emerald-950"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-emerald-950 font-display">
                        {(item.product.priceSom * item.quantity).toLocaleString()} KGS
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pricing area sum & Checkout Form */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50/50 space-y-4">
            
            {/* Summary math block */}
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>{dict.subtotal}</span>
                <span className="font-semibold text-slate-800 font-mono">{subtotal.toLocaleString()} KGS</span>
              </div>
              <div className="flex justify-between">
                <span>{currentLang === "kg" ? "Жеткирүү (Бишкек жана бүт КР)" : "Доставка (Бишкек и весь КР)"}</span>
                <span className="font-semibold text-slate-800 font-mono">
                  {deliveryCost === 0 ? "Акысыз (FREE)" : `${deliveryCost} KGS`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-emerald-950 border-t border-slate-200/70 pt-2.5">
                <span>{dict.total}</span>
                <span className="font-display">{total.toLocaleString()} KGS</span>
              </div>
            </div>

            {/* Simulated instant order Form view toggle */}
            {!checkoutOpen ? (
              <div className="space-y-2">
                <button
                  id="checkout-toggle-btn"
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full py-3.5 bg-emerald-950 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs sm:text-sm tracking-wide transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  <span>{currentLang === "kg" ? "Жеткирүү дарегин жазуу" : "Заполнить доставку"}</span>
                </button>
                
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-lime-600 hover:bg-lime-700 text-white font-semibold rounded-xl text-xs tracking-wide transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{dict.checkoutBtn}</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSimulateCheckout} className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="block text-xs font-bold text-slate-800 uppercase tracking-wide">
                  {currentLang === "kg" ? "Жеткирүү Маалыматы" : "Данные Получателя"}
                </span>

                {/* Name */}
                <div className="space-y-1 relative">
                  <span className="absolute left-2.5 top-7 text-slate-400">
                    <User className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={dict.orderFormName}
                    className="w-full p-2 pl-8.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:border-gold-500"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1 relative">
                  <span className="absolute left-2.5 top-2.5 text-slate-400">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={dict.orderFormPhone + " (мис: +996...)"}
                    className="w-full p-2 pl-8.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:border-gold-500"
                  />
                </div>

                {/* Shipping address */}
                <div className="space-y-1 relative">
                  <span className="absolute left-2.5 top-2.5 text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={dict.orderFormDelivery + " (мис: Бишкек ш., Чүй 12)"}
                    className="w-full p-2 pl-8.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:border-gold-500"
                  />
                </div>

                {orderCompleted && (
                  <div className="p-3 bg-emerald-50 text-xs text-emerald-800 rounded-xl flex items-center gap-2 font-medium border border-emerald-250 animate-pulse">
                    <Check className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                    <span>{dict.orderSuccessMessage}</span>
                  </div>
                )}

                {/* Buttons block inside form */}
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-semibold"
                  >
                    {currentLang === "kg" ? "Артка" : "Назад"}
                  </button>

                  <button
                    type="submit"
                    className="flex-1 py-2 px-3 bg-emerald-950 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{dict.simulatedCheckout}</span>
                  </button>
                </div>

                {/* Perfect integration: Whatsapp link overlay option too */}
                <div className="border-t border-slate-100 pt-2 mt-2">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-lime-600 hover:bg-lime-700 text-white font-semibold rounded-lg text-[10px] sm:text-xs tracking-wide transition-all shadow-xs flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{dict.checkoutBtn}</span>
                  </a>
                </div>

              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
