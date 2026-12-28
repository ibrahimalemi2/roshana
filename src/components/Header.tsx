import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, ArrowRight, Sparkles, Play, Sun, Moon, Globe, FileDown } from 'lucide-react';
import { CartItem } from '../types';
import { RoshnaLogo } from './RoshnaLogo';
import { RoshnaEmblem } from './RoshnaEmblem';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onReplaySplash?: () => void;
  onNavigate: (sectionId: string) => void;
}

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.05 24l6.348-1.665a11.838 11.838 0 005.65 1.439h.005c6.554 0 11.89-5.336 11.893-11.893a11.82 11.82 0 00-3.483-8.413z" />
  </svg>
);

export const Header: React.FC<HeaderProps> = ({
  cart,
  onOpenCart,
  onOpenSearch,
  onReplaySplash,
  onNavigate
}) => {
  const { isDark, toggleTheme } = useTheme();
  const { language, toggleLanguage, t, isRtl } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: t.nav.home, target: 'hero' },
    { label: t.nav.collection, target: 'collection' },
    { label: t.nav.craft, target: 'craft' },
    { label: t.nav.materials, target: 'materials' },
    { label: t.nav.reviews, target: 'reviews' },
    { label: t.nav.faq, target: 'faq' }
  ];

  const handleLinkClick = (target: string) => {
    setActiveSection(target);
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300  shadow-xs">
      {/* 0. Top Utility Bar (Deep Navy #0A1428) */}
      <div className="bg-[#18345F] text-white text-[11px] py-1.5 px-3 sm:px-6 lg:px-10 border-b border-white/10 flex items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2 uppercase tracking-wider text-[#EAA023] font-semibold text-[10px] sm:text-[11px] truncate">
          <span>{isRtl ? 'به روشنا ولت خوش آمدید — سویچ و ساکت با کیفیت عالی' : 'WELCOME TO ROSHNA VOLT — SWITCH TO QUALITY'}</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-slate-300 uppercase tracking-widest text-[10px] flex-shrink-0">
          <span>{isRtl ? 'کیفیت' : 'Quality'}</span>
          <span className="text-white/30">|</span>
          <span>{isRtl ? 'مصئونیت' : 'Safety'}</span>
          <span className="text-white/30">|</span>
          <span>{isRtl ? 'نوآوری' : 'Innovation'}</span>
        </div>
      </div>

      {/* Main Navigation Bar (Clean Crisp White in Light Mode / Deep Navy in Dark Mode) */}
      <nav
        className={`w-full transition-all duration-300 ${isDark
            ? isScrolled
              ? 'bg-[#18345F]/95 backdrop-blur-md shadow-lg border-b border-[#1E293B]'
              : 'bg-[#18345F] border-b border-[#1E293B]/80 text-white'
            : isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E5DED2]'
              : 'bg-white border-b border-[#E5DED2] text-[#18345F]'
          }`}
      >
        <div className={`max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-16 ${isScrolled ? "sm:h-[68px]" : "sm:h-20"} flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300`}>

          {/* 1. Left Logo Brand Cluster */}
          <div className="flex items-center flex-shrink-0">
            <button
              onClick={() => handleLinkClick('hero')}
              className="group flex items-center gap-2.5 focus:outline-none cursor-pointer"
              aria-label="Roshna Home"
            >
              {/* Primary Wordmark */}
              <div className="h-7 sm:h-10 flex items-center flex-shrink-0">
                <img
                  src={isDark ? '/assets/roshna-logo-1024-white.png' : '/assets/roshna-logo-1024.png'}
                  alt="ROSHNA"
                  className="h-7 sm:h-10 w-auto max-[390px]:max-w-[calc(100vw-236px)] object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </button>
          </div>

          {/* 2. Centered Navigation Links (Desktop) */}
          <div className="hidden xl:flex items-center gap-3 2xl:gap-5 flex-shrink-0">
            {navLinks.map((link) => {
              const isActive = activeSection === link.target;
              return (
                <button
                  key={link.target}
                  onClick={() => handleLinkClick(link.target)}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-xs 2xl:text-sm font-semibold tracking-normal transition-all relative py-2 whitespace-nowrap flex-shrink-0 cursor-pointer group ${isActive
                      ? 'text-[#18345F] dark:text-[#EAA023]'
                      : isDark
                        ? 'text-slate-300 hover:text-[#EAA023]'
                        : 'text-[#142B4E]/85 hover:text-[#142B4E]'
                    }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2.5px] transition-all duration-300 ease-out ${isActive ? 'w-full bg-[#EAA023]' : 'w-0 bg-[#EAA023] group-hover:w-full'
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* 3. Right Action Icons & Mobile Controls */}
          <div className="flex items-center gap-1 sm:gap-2 lg:gap-2.5 flex-shrink-0">

            {/* BRAND DARK MODE TOGGLE */}
            <button
              onClick={toggleTheme}
              className={`relative inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-full border transition-all duration-300 flex-shrink-0 cursor-pointer  group ${isDark
                  ? 'bg-[#203B64] border-[#EAA023]/50 text-[#EAA023] hover:bg-[#294A7D] shadow-sm shadow-[#EAA023]/15'
                  : 'bg-white border-[#E5DED2] text-[#142B4E] hover:border-[#EAA023] hover:text-[#EAA023] shadow-xs'
                }`}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Brand Deep Navy Mode'}
              title={isDark ? 'Theme: Brand Deep Navy (#0A1128) • Click for Light Mode' : 'Theme: Light Mode • Click for Brand Deep Navy Dark (#0A1128)'}
            >
              <span className="relative w-4 h-4 flex items-center justify-center">
                {isDark ? (
                  <Sun className="w-3.5 h-3.5 text-[#EAA023] group-hover:rotate-45 transition-transform duration-300" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-[#142B4E] group-hover:-rotate-12 transition-transform duration-300" />
                )}
              </span>
              <span className="text-[11px] font-semibold tracking-wider uppercase hidden sm:inline">
                {isDark ? t.nav.darkMode : t.nav.lightMode}
              </span>
            </button>

            {/* DUAL LANGUAGE TOGGLE (EN / FA) */}
            <button
              onClick={toggleLanguage}
              className={`relative inline-flex items-center gap-1 px-2 py-1.5 sm:px-3 sm:py-1.5 rounded-full border transition-all duration-300 flex-shrink-0 cursor-pointer  group ${isDark
                  ? 'bg-[#203B64] border-[#EAA023]/40 text-[#EAA023] hover:bg-[#294A7D] shadow-xs'
                  : 'bg-white border-[#E5DED2] text-[#142B4E] hover:border-[#EAA023] hover:text-[#EAA023] shadow-xs'
                }`}
              aria-label={language === 'en' ? 'تغییر به زبان دری' : 'Switch to English'}
              title={language === 'en' ? 'تغییر زبان به دری' : 'Switch to English'}
            >
              <Globe className="w-3.5 h-3.5 text-[#EAA023] group-hover:rotate-45 transition-transform duration-300" />
              <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase">
                {language === 'en' ? 'دری' : 'EN'}
              </span>
            </button>

            {/* Search Trigger (Hidden on tiny screens, accessible in drawer) */}
            <button
              onClick={onOpenSearch}
              className={`p-2 sm:p-2.5 rounded-full transition-colors inline-flex items-center justify-center flex-shrink-0 cursor-pointer ${isDark
                  ? 'text-white hover:bg-[#203B64] hover:text-[#EAA023]'
                  : 'text-[#142B4E] hover:bg-[#FAF7F1] hover:text-[#EAA023]'
                }`}
              aria-label="Search collection"
              title="Search collection"
            >
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* Shopping Bag Trigger */}
            <button
              onClick={onOpenCart}
              className={`relative p-2 sm:p-2.5 rounded-full transition-colors flex items-center justify-center flex-shrink-0 cursor-pointer ${isDark
                  ? 'text-white hover:bg-[#203B64] hover:text-[#EAA023]'
                  : 'text-[#142B4E] hover:bg-[#FAF7F1] hover:text-[#EAA023]'
                }`}
              aria-label="Shopping bag"
              title="Shopping bag"
            >
              <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 rtl:-left-0.5 rtl:right-auto bg-[#142B4E] text-[#EAA023] text-[10px] font-bold w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border-2 border-[#EAA023] shadow-xs">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* WhatsApp Direct Client Button (Desktop / Tablet) */}
            <a
              href={isRtl
                ? "https://wa.me/93780880007?text=سلام%20روشنا%20ولت،%20مایل%20به%20دریافت%20معلومات%20در%20مورد%20سویچ‌ها%20و%20ساکت‌ها%20هستم."
                : "https://wa.me/93780880007?text=Hello%20Roshna%20Volt,%20I%20would%20like%20to%20inquire%20about%20your%20switches%20and%20sockets%20collection."}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase px-3.5 py-2 rounded-lg bg-[#18345F] text-white hover:bg-[#294A7D] transition-all shadow-xs hover:shadow-md whitespace-nowrap flex-shrink-0 cursor-pointer group"
              title="Chat with Roshna on WhatsApp"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current text-[#25D366] group-hover:scale-110 transition-transform" />
              <span className="font-bold tracking-widest">{isRtl ? 'واتس‌اپ' : 'WHATSAPP'}</span>
            </a>

            {/* Hamburger Menu Toggle (Mobile & Tablet) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 sm:p-2.5 rounded-full transition-colors xl:hidden focus:outline-none flex-shrink-0 cursor-pointer border ${isDark
                  ? 'bg-[#203B64] border-[#1E293B] text-white hover:border-[#EAA023]/50'
                  : 'bg-white border-[#E5DED2] text-[#142B4E] hover:border-[#EAA023]'
                }`}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#EAA023]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu - Full Screen Luxury Overlay */}
      {mobileMenuOpen && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`fixed inset-0 z-50 xl:hidden flex flex-col justify-between animate-fadeIn  ${
            isDark ? 'bg-[#142B4E] text-white' : 'bg-white text-[#142B4E]'
          }`}
        >
          {/* Top Bar inside Mobile Drawer */}
          <div className={`px-4 sm:px-6 h-16 border-b flex items-center justify-between ${
            isDark ? 'border-[#1E293B] bg-[#070D1E]' : 'border-[#E5DED2] bg-[#FAF7F1]'
          }`}>
            <button
              onClick={() => handleLinkClick('hero')}
              className="flex items-center gap-2 focus:outline-none cursor-pointer"
            >
              <img
                src={isDark ? '/assets/roshna-logo-1024-white.png' : '/assets/roshna-logo-1024.png'}
                alt="ROSHNA"
                className="h-7 w-auto object-contain"
              />
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#203B64] border-[#1E293B] text-white hover:text-[#EAA023]'
                  : 'bg-white border-[#E5DED2] text-[#142B4E] hover:text-[#EAA023]'
              }`}
              aria-label="Close menu"
            >
              <X className="w-5 h-5 text-[#EAA023]" />
            </button>
          </div>

          {/* Scrollable Nav Links & Actions */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Quick Preferences Bar inside Drawer */}
            <div className={`p-3 rounded-2xl border flex items-center justify-between ${
              isDark ? 'bg-[#203B64]/80 border-[#1E293B]' : 'bg-[#F1F5F9] border-[#E5DED2]'
            }`}>
              <div className="flex items-center gap-2">
                <RoshnaEmblem className="w-5 h-5" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#EAA023]">
                  {isRtl ? 'روشنا ولت' : 'Roshna Volt'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {/* Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  className={`p-1.5 rounded-full border text-xs flex items-center gap-1 px-2.5 cursor-pointer ${
                    isDark
                      ? 'bg-[#142B4E] border-[#EAA023]/40 text-[#EAA023]'
                      : 'bg-white border-[#E5DED2] text-[#142B4E]'
                  }`}
                >
                  {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span className="text-[10px] font-semibold">{isDark ? t.nav.lightMode : t.nav.darkMode}</span>
                </button>

                {/* Language Toggle */}
                <button
                  onClick={toggleLanguage}
                  className={`p-1.5 rounded-full border text-xs flex items-center gap-1 px-2.5 cursor-pointer ${
                    isDark
                      ? 'bg-[#142B4E] border-[#EAA023]/40 text-[#EAA023]'
                      : 'bg-white border-[#E5DED2] text-[#142B4E]'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5 text-[#EAA023]" />
                  <span className="text-[10px] font-bold uppercase">{language === 'en' ? 'دری' : 'EN'}</span>
                </button>
              </div>
            </div>

            {/* Navigation Links with RTL / LTR alignment */}
            <div className="space-y-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.target;
                return (
                  <button
                    key={link.target}
                    onClick={() => handleLinkClick(link.target)}
                    className={`w-full py-3 px-4 rounded-xl text-left rtl:text-right font-serif-heading text-xl sm:text-2xl flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#EAA023]/15 text-[#EAA023] font-bold'
                        : isDark
                          ? 'text-slate-200 hover:bg-white/5 hover:text-[#EAA023]'
                          : 'text-[#142B4E] hover:bg-slate-100 hover:text-[#EAA023]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className={`w-4 h-4 text-[#EAA023] transition-transform ${
                      isRtl ? 'rotate-180' : ''
                    } ${isActive ? 'opacity-100' : 'opacity-40'}`} />
                  </button>
                );
              })}
            </div>

            {/* Action Buttons in Drawer */}
            <div className="space-y-2.5 pt-2">
              {/* Search Button */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className={`w-full py-3 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isDark
                    ? 'border-[#1E293B] bg-[#203B64] text-white hover:border-[#EAA023]/60'
                    : 'border-[#E5DED2] bg-white text-[#142B4E] hover:border-[#EAA023]'
                }`}
              >
                <Search className="w-4 h-4 text-[#EAA023]" />
                <span>{isRtl ? 'جستجوی محصولات و مدل‌ها' : 'Search Electrical Catalog'}</span>
              </button>

              {/* Download Catalog PDF Button */}
              <a
                href="/catalog.pdf"
                download="roshna-catalog.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isDark
                    ? 'border-[#EAA023]/40 bg-[#EAA023]/10 text-[#EAA023] hover:bg-[#EAA023]/20'
                    : 'border-[#EAA023]/50 bg-[#EAA023]/10 text-[#142B4E] hover:bg-[#EAA023]/20'
                }`}
              >
                <FileDown className="w-4 h-4 text-[#EAA023]" />
                <span>{isRtl ? 'دانلود کاتالوگ رسمی (PDF)' : 'Download Catalog (PDF)'}</span>
              </a>

              {/* WhatsApp Button */}
              <a
                href={isRtl
                  ? "https://wa.me/93780880007?text=سلام%20روشنا%20ولت،%20مایل%20به%20دریافت%20معلومات%20در%20مورد%20سویچ‌ها%20و%20ساکت‌ها%20هستم."
                  : "https://wa.me/93780880007?text=Hello%20Roshna%20Volt,%20I%20would%20like%20to%20inquire%20about%20your%20switches%20and%20sockets%20collection."}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition-colors shadow-sm cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>{isRtl ? 'گفتگو در واتس‌اپ' : 'Chat on WhatsApp'}</span>
              </a>
            </div>
          </div>

          {/* Drawer Footer Contact Bar */}
          <div className={`p-4 border-t text-center text-xs space-y-1 ${
            isDark ? 'border-[#1E293B] bg-[#070D1E] text-slate-400' : 'border-[#E5DED2] bg-[#FAF7F1] text-slate-500'
          }`}>
            <p className="font-semibold text-[#EAA023]">
              {isRtl ? 'روشنا ولت — سویچ و ساکت ساختمانی' : 'Roshna Volt Hardware'}
            </p>
            <p className="text-[11px]">
              {isRtl ? 'تماس: ۰۰۷ ۸۸۰۰۰ ۰۷۸ | کابل، چهارراهی لب‌جر' : 'Phone: +93 780 88000 7 | Kabul, Afghanistan'}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
