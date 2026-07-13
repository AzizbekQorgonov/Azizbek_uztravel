import React from "react";
import { Compass, Sparkles, Sliders, PhoneCall } from "lucide-react";

interface NavbarProps {
  onOpenAdvisor: () => void;
  onOpenAdmin: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({
  onOpenAdvisor,
  onOpenAdmin,
  activeTab,
  setActiveTab
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-black/10 h-20 flex items-center">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => setActiveTab("home")}
            id="nav-logo"
          >
            <div className="w-8 h-8 bg-[#C5A059] flex items-center justify-center font-sans">
              <span className="text-white font-black text-lg">U</span>
            </div>
            <div>
              <span className="font-sans text-xl font-black tracking-tighter uppercase text-brand-900 block leading-none">
                UZTRAVEL
              </span>
              <span className="block text-[8px] uppercase tracking-widest text-gray-500 font-semibold mt-1">
                Premium Tour Operator
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-6">
            <button
              onClick={() => setActiveTab("home")}
              className={`font-sans text-xs font-bold uppercase tracking-widest transition-all cursor-pointer pb-1 ${
                activeTab === "home"
                  ? "text-brand-900 border-b-2 border-brand-900"
                  : "text-gray-500 hover:text-brand-900"
              }`}
              id="nav-link-home"
            >
              Bosh Sahifa
            </button>
            <button
              onClick={() => setActiveTab("tours")}
              className={`font-sans text-xs font-bold uppercase tracking-widest transition-all cursor-pointer pb-1 ${
                activeTab === "tours"
                  ? "text-brand-900 border-b-2 border-brand-900"
                  : "text-gray-500 hover:text-brand-900"
              }`}
              id="nav-link-tours"
            >
              Sayohat Paketlari
            </button>
            <button
              onClick={() => setActiveTab("about")}
              className={`font-sans text-xs font-bold uppercase tracking-widest transition-all cursor-pointer pb-1 ${
                activeTab === "about"
                  ? "text-brand-900 border-b-2 border-brand-900"
                  : "text-gray-500 hover:text-brand-900"
              }`}
              id="nav-link-about"
            >
              Biz Haqimizda
            </button>
            <button
              onClick={() => setActiveTab("faqs")}
              className={`font-sans text-xs font-bold uppercase tracking-widest transition-all cursor-pointer pb-1 ${
                activeTab === "faqs"
                  ? "text-brand-900 border-b-2 border-brand-900"
                  : "text-gray-500 hover:text-brand-900"
              }`}
              id="nav-link-faqs"
            >
              Savollar
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenAdmin}
              className="px-3 py-2 border border-black/10 hover:border-black/30 text-gray-700 hover:text-brand-900 transition-colors flex items-center space-x-1.5 cursor-pointer text-xs uppercase font-bold tracking-wider"
              title="Menejer paneli & amoCRM integratsiyasi"
              id="btn-admin-panel"
            >
              <Sliders className="w-4 h-4 text-gray-700" />
              <span className="hidden lg:inline">Admin Panel</span>
            </button>

            <button
              onClick={onOpenAdvisor}
              className="bg-[#C5A059]/10 hover:bg-[#C5A059]/20 text-[#C5A059] px-3.5 py-2 text-xs font-bold uppercase tracking-widest flex items-center space-x-1.5 transition-all cursor-pointer border border-[#C5A059]/20"
              id="btn-ai-advisor"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>AI Maslahat</span>
            </button>

            <a
              href="#tours"
              onClick={() => setActiveTab("tours")}
              className="px-6 py-2 border-2 border-black font-bold text-xs uppercase hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center space-x-1.5"
              id="btn-nav-book"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Band qilish</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
