import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, User, Brain, AlertCircle, HelpCircle } from "lucide-react";
import { Dictionary } from "../types";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface MurasStylistProps {
  currentLang: "kg" | "ru";
  dict: Dictionary;
}

export default function MurasStylist({ currentLang, dict }: MurasStylistProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const endOfChatRef = useRef<HTMLDivElement>(null);

  // Suggested prompt questions to make user experience highly interactive
  const promptQuestionsKg = [
    "Тойго же кудалыкка кийим сунуштап берчи?",
    "Кочкор мүйүз оймонун мааниси кандай?",
    "Заманбап активдүү худиге кайсы өлчөм туура келет?",
    "Жибек кардиганды кантип сонун улуттук айкалыштырса болот?"
  ];

  const promptQuestionsRu = [
    "Что надеть из этно-стиля на кыргызский той?",
    "В чем значение узора Кочкор мююз?",
    "Каковы правила ухода за шелковым шарфом?",
    "Помоги определить размер на рост 180 см?"
  ];

  const prompts = currentLang === "kg" ? promptQuestionsKg : promptQuestionsRu;

  // Initialize greeting on language switch or first open
  useEffect(() => {
    setMessages([
      {
        role: "assistant",
        content: dict.stylistGreeting,
      },
    ]);
  }, [currentLang, dict]);

  // Scroll to bottom on updates
  useEffect(() => {
    endOfChatRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    setErrorText(null);
    const newMessages = [...messages, { role: "user" as const, content: text }];
    setMessages(newMessages);
    setInputVal("");
    setLoading(true);

    try {
      const response = await fetch("/api/stylist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages,
          lang: currentLang,
        }),
      });

      if (!response.ok) {
        throw new Error(currentLang === "kg" 
          ? "Байланыш катасы кетти. Стилист АИ убактылуу дем алууда." 
          : "Ошибка связи с сервером. AI-стилист временно ушел на перерыв."
        );
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "No reply body content returned." },
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "Something went wrong during Gemini call.");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputVal);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 family-sans">
      
      {/* Floating Avatar Trigger Button */}
      {!isOpen && (
        <button
          id="muras-stylist-trigger"
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-emerald-950 text-gold-550 shadow-2xl hover:bg-gold-600 hover:text-emerald-950 transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-hidden ring-4 ring-gold-500/20"
          title={dict.personalStylist}
        >
          <div className="relative">
            <Brain className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gold-500"></span>
            </span>
          </div>
        </button>
      )}

      {/* Expanded Stylist Workspace Panel */}
      {isOpen && (
        <div 
          className="w-[calc(100vw-32px)] sm:w-96 bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-[520px] transition-all duration-300"
          id="muras-stylist-panel"
        >
          {/* Header */}
          <div className="bg-emerald-950 p-4 flex items-center justify-between border-b border-gold-500/20">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center text-emerald-950 font-bold shadow-md">
                <Brain className="w-5.5 h-5.5 animate-spin-slow" />
              </div>
              <div>
                <span className="block text-sm font-semibold text-white tracking-wide">
                  {dict.personalStylist}
                </span>
                <span className="block text-[9px] text-gold-200/80 font-mono uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-gold-500" />
                  <span>Interactive Advisor</span>
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((m, index) => {
              const isAssistant = m.role === "assistant";
              return (
                <div 
                  key={index} 
                  className={`flex gap-2.5 max-w-[85%] ${isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                >
                  {/* Micro avatar */}
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] shrink-0 shadow-xs ${
                    isAssistant ? "bg-gold-500 text-emerald-950 font-bold" : "bg-slate-300 text-slate-700"
                  }`}>
                    {isAssistant ? <Sparkles className="w-3.5 h-3.5 fill-current" /> : <User className="w-3.5 h-3.5" />}
                  </div>

                  {/* Message bubble */}
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed shadow-xs ${
                    isAssistant 
                      ? "bg-white border border-slate-200 text-slate-800" 
                      : "bg-emerald-950 text-white"
                  }`}>
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  </div>
                </div>
              );
            })}

            {/* Loading animator */}
            {loading && (
              <div className="flex gap-2.5 max-w-[80%] mr-auto items-center">
                <div className="w-7 h-7 rounded-lg bg-gold-200 flex items-center justify-center shrink-0">
                  <Brain className="w-3.5 h-3.5 text-gold-700 animate-bounce" />
                </div>
                <div className="bg-white border border-slate-200 p-3 rounded-2xl shadow-xs text-[11px] text-slate-400 italic">
                  {currentLang === "kg" ? "Мурас АИ Стилист ойлонуп жатат..." : "Стилист Мурас АИ подбирает образ..."}
                </div>
              </div>
            )}

            {/* Error messaging */}
            {errorText && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-xs flex gap-2 items-start mt-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block">Connection Error</span>
                  <p className="text-[11px] font-light leading-relaxed">{errorText}</p>
                </div>
              </div>
            )}

            <div ref={endOfChatRef} />
          </div>

          {/* Quick recommendation prompts bubbles */}
          {messages.length < 3 && (
            <div className="p-3 bg-slate-100 border-t border-slate-200 space-y-1.5">
              <span className="text-[9px] text-slate-450 uppercase font-bold tracking-widest block flex items-center gap-1 px-1">
                <HelpCircle className="w-3 h-3" />
                <span>{currentLang === "kg" ? "Берилүүчү суроолор" : "Популярные вопросы"}</span>
              </span>
              <div className="flex flex-wrap gap-1">
                {prompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(p)}
                    className="p-2 text-[10px] bg-white border border-slate-200 rounded-xl text-slate-700 hover:text-emerald-900 hover:border-gold-500 text-left cursor-pointer transition-all leading-snug truncate max-w-full"
                    title={p}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Chat sending Form */}
          <form onSubmit={handleFormSubmit} className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={dict.stylistPlaceholder}
              className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:border-gold-500"
              disabled={loading}
            />
            <button
              type="submit"
              id="muras-stylist-send"
              disabled={!inputVal.trim() || loading}
              className="p-2.5 rounded-xl bg-emerald-950 text-gold-500 hover:bg-gold-500 hover:text-emerald-950 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
