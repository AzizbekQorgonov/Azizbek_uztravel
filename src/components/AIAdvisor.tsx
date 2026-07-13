import React, { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Compass, Bot, User, ArrowRight, CornerDownLeft, Loader2 } from "lucide-react";

interface AIAdvisorProps {
  isOpen: boolean;
  onClose: () => void;
  onBookTourName: (tourName: string) => void;
}

interface Message {
  role: "user" | "model";
  text: string;
}

const STARTER_PROMPTS = [
  "Samarqandda 2 kunlik qanday sayohat rejasini tuzish mumkin?",
  "Buxoroning eng qadimiy va qiziqarli joylarini aytib bering.",
  "Zomin tog'larida dam olish uchun eng qulay mavsum qachon?",
  "O'zbekistonda qaysi milliy taomlarni albatta tatib ko'rish kerak?"
];

export default function AIAdvisor({ isOpen, onClose, onBookTourName }: AIAdvisorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Assalomu alaykum! Men UZTRAVEL AI - sizning shaxsiy sayohat maslahatchingizman. O'zbekistonning go'zal go'shalari, tarixiy shaharlari, milliy taomlarimiz yoki turlarimiz haqida nimalarni bilishni istaysiz? Sizga mukammal sayohat rejasini tuzishga yordam beraman!"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg = textToSend;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);

    try {
      // Format history for backend
      const history = messages.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const res = await fetch("/api/gemini/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          history: history
        })
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        setMessages((prev) => [...prev, { role: "model", text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            text: "Kechirasiz, javob olishda muammo yuz berdi. Iltimos, qayta urinib ko'ring yoki to'g'ridan-to'g'ri operatorlarimiz bilan bog'laning."
          }
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Tarmoq xatosi. Sun'iy intellekt xizmati ulanishda muammo bo'ldi."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Simple formatter to parse basic Markdown-like strings from Gemini
  const formatReply = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, i) => {
      let content = line;
      // Bold text formatting
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
          parts.push(content.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="font-bold text-brand-900">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      if (lastIndex < content.length) {
        parts.push(content.substring(lastIndex));
      }

      const renderedContent = parts.length > 0 ? parts : content;

      if (line.startsWith("- ") || line.startsWith("* ")) {
        return (
          <li key={i} className="ml-4 list-disc text-sm text-gray-700 leading-relaxed mb-1">
            {renderedContent}
          </li>
        );
      }
      if (line.match(/^\d+\.\s/)) {
        return (
          <li key={i} className="ml-4 list-decimal text-sm text-gray-700 leading-relaxed mb-1">
            {renderedContent}
          </li>
        );
      }
      if (line.trim() === "") {
        return <div key={i} className="h-2"></div>;
      }
      return (
        <p key={i} className="text-sm text-gray-700 leading-relaxed mb-2">
          {renderedContent}
        </p>
      );
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-brand-900/60 backdrop-blur-xs">
      {/* Sidebar Panel */}
      <div 
        className="bg-[#F4F4F2] w-full max-w-lg h-full flex flex-col border-l border-black relative"
        id="ai-advisor-panel"
      >
        {/* Panel Header */}
        <div className="bg-brand-900 text-white p-5 flex justify-between items-center border-b border-black">
          <div className="flex items-center space-x-3">
            <div className="bg-[#C5A059] text-black p-2 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="flex items-center space-x-2">
                <h3 className="font-sans text-base font-black uppercase tracking-tight">UZTRAVEL AI</h3>
                <span className="bg-[#C5A059] text-black text-[8px] uppercase tracking-wider px-1.5 py-0.5 font-bold animate-pulse">
                  Gemini-3.5
                </span>
              </div>
              <p className="text-[9px] uppercase tracking-widest text-[#C5A059] font-bold">24/7 Sayohat maslahat va gid xizmati</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-[#C5A059] transition-colors cursor-pointer"
            id="btn-close-advisor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat History Area */}
        <div className="flex-grow overflow-y-auto p-5 bg-[#F4F4F2] space-y-4">
          {messages.map((m, index) => (
            <div 
              key={index} 
              className={`flex space-x-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              id={`chat-message-${index}`}
            >
              {m.role === "model" && (
                <div className="w-8 h-8 bg-brand-900 text-[#C5A059] flex items-center justify-center flex-shrink-0 border border-white/10">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div 
                className={`max-w-[80%] p-4 text-left ${
                  m.role === "user" 
                    ? "bg-brand-900 text-white border border-black" 
                    : "bg-white border border-black/10 text-gray-800"
                }`}
              >
                {m.role === "model" ? (
                  <div className="space-y-1">{formatReply(m.text)}</div>
                ) : (
                  <p className="text-xs leading-relaxed">{m.text}</p>
                )}
              </div>
              {m.role === "user" && (
                <div className="w-8 h-8 bg-[#C5A059] text-black flex items-center justify-center flex-shrink-0 font-bold text-xs border border-black/10">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="flex space-x-3 justify-start" id="chat-loading-indicator">
              <div className="w-8 h-8 bg-brand-900 text-[#C5A059] flex items-center justify-center flex-shrink-0 border border-white/10">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-black/10 p-4 flex items-center space-x-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#C5A059]" />
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Sayohat maslahatchisi reja tuzmoqda...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Starter prompts drawer */}
        {messages.length === 1 && (
          <div className="px-5 py-4 border-t border-black/10 bg-white space-y-2.5 text-left">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Tezkor so'rovlar:
            </p>
            <div className="flex flex-wrap gap-2">
              {STARTER_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="text-left text-xs bg-[#F4F4F2] hover:bg-[#C5A059]/10 text-brand-900 border border-black/10 px-3 py-2 transition-all cursor-pointer font-medium"
                  id={`starter-prompt-${idx}`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form Footer */}
        <div className="p-4 border-t border-black/10 bg-white">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }} 
            className="relative flex items-center"
            id="chat-input-form"
          >
            <input
              type="text"
              disabled={loading}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="O'zbekiston turlari haqida so'rang..."
              className="w-full pl-4 pr-12 py-3.5 bg-[#F4F4F2] border border-black/10 text-xs focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-900 transition-all placeholder:text-gray-400"
              id="chat-input-text"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="absolute right-2 p-2 bg-brand-900 hover:bg-black text-[#C5A059] hover:text-white disabled:bg-gray-100 disabled:text-gray-400 transition-all cursor-pointer border border-black/10"
              id="btn-chat-send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-3 px-1 gap-2">
            <span className="text-[10px] text-gray-400">
              * Shuningdek, ushbu chat orqali gid buyurtma qilishingiz mumkin.
            </span>
            <button
              onClick={() => {
                onClose();
                onBookTourName("AI Maslahatlashuv Sayohati");
              }}
              className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider hover:text-brand-900 flex items-center space-x-1 cursor-pointer"
              id="btn-book-from-chat"
            >
              <span>Operatorga xabar berish</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
