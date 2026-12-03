"use client";

import type { Dictionary } from "@/dictionaries";
import Link from 'next/link';
import Image from 'next/image';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

function subscribeScroll(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
}

export function Navbar({ lang, dict }: { lang: string, dict: Dictionary["nav"] }) {
  const isDark = useSyncExternalStore(subscribeTheme, () => document.documentElement.classList.contains('dark'), () => false);
  const isScrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 20, () => false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Keep the visitor on the same page when switching language
  const localizedPath = (target: string) => pathname.replace(/^\/(en|de)(?=\/|$)/, `/${target}`);

  const toggleTheme = () => {
    const root = document.documentElement;
    // The class change is picked up by subscribeTheme
    const next = isDark ? 'light' : 'dark';
    root.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('theme', next);
    } catch {}
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 ${isScrolled ? 'bg-background/85 backdrop-blur-xl border-b border-black/5 dark:border-white/5' : 'bg-transparent border-transparent'}`}>
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        <Link href={`/${lang}`} className="flex items-center">
          <Image 
            src="/logo-final.png" 
            alt="QODEVS" 
            loading="eager"
            width={140} 
            height={30} 
            className="h-12 w-auto object-contain" 
          />
        </Link>
        
        <div className="hidden lg:flex items-center gap-7 text-[13px] text-muted-foreground">
          <Link href={`/${lang}`} className="hover:text-foreground transition-colors">{dict.home}</Link>
          <Link href={`/${lang}/about`} className="hover:text-foreground transition-colors">{dict.about}</Link>
          <Link href={`/${lang}/services`} className="hover:text-foreground transition-colors">{dict.services}</Link>
          <Link href={`/${lang}/blog/bsi-tr-03161`} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:opacity-80 transition-opacity">
            <span className="w-1.5 h-1.5 bg-primary"></span>
            {dict.tr03161}
          </Link>
          <Link href={`/${lang}/blog`} className="hover:text-foreground transition-colors">{dict.blog}</Link>
          <Link href={`/${lang}/contact`} className="hover:text-foreground transition-colors">{dict.contact}</Link>
        </div>

        <div className="flex items-center gap-4">
          
          {/* Language Switcher */}
          <div className="flex items-center gap-2 mr-2">
            <Link href={localizedPath('en')} className={`text-xs font-bold ${lang === 'en' ? 'text-primary' : 'text-muted-foreground'}`}>EN</Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href={localizedPath('de')} className={`text-xs font-bold ${lang === 'de' ? 'text-primary' : 'text-muted-foreground'}`}>DE</Link>
          </div>

          <button 
            onClick={toggleTheme}
            className="hidden lg:flex p-2.5 rounded-full bg-card border border-border text-foreground hover:bg-muted transition-colors"
            aria-label={dict.toggle_theme}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link href={`/${lang}/contact`} className="hidden lg:flex px-6 py-2.5 rounded-full bg-primary text-white hover:opacity-90 text-[13px] font-medium transition-opacity">
            {dict.contact_btn}
          </Link>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label={dict.toggle_menu}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border shadow-lg py-6 px-6 flex flex-col gap-6">
          <Link href={`/${lang}`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-foreground">{dict.home}</Link>
          <Link href={`/${lang}/about`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-foreground">{dict.about}</Link>
          <Link href={`/${lang}/services`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-foreground">{dict.services}</Link>
          <Link href={`/${lang}/blog/bsi-tr-03161`} onClick={() => setIsMobileMenuOpen(false)} className="inline-flex items-center gap-2 text-lg font-semibold text-primary">
            <span className="w-1.5 h-1.5 bg-primary"></span>
            {dict.tr03161}
          </Link>
          <Link href={`/${lang}/blog`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-foreground">{dict.blog}</Link>
          <Link href={`/${lang}/contact`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-foreground">{dict.contact}</Link>
          
          <div className="flex items-center gap-4 pt-4 border-t border-border">
            <span className="text-sm text-muted-foreground">{dict.theme}</span>
            <button 
              onClick={toggleTheme}
              aria-label={dict.toggle_theme}
              className="p-2.5 rounded-full bg-card border border-border text-foreground hover:bg-muted transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
