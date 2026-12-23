import React, { useState, useRef } from 'react';
import { Search, ShoppingBag, User, X, Menu, ArrowRight } from 'lucide-react';
import { ProductCategory, MotiveUser } from '../types';

interface NavbarProps {
  activeCategory: ProductCategory | 'About' | 'Sale' | 'Kids';
  onSelectCategory: (cat: any) => void;
  onSelectQuickFilter?: (filter: 'Top Jackets' | 'Go-to Fleece' | 'Winter Boots') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  user: MotiveUser | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeCategory,
  onSelectCategory,
  onSelectQuickFilter,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenAccount,
  user,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const mainNavItems = [
    { label: 'Shop the Season', value: 'Shop the Season' },
    { label: "Men's", value: "Men's" },
    { label: "Women's", value: "Women's" },
    { label: "Kids'", value: "Kids" },
    { label: 'Footwear', value: 'Footwear' },
    { label: 'Bags & Gear', value: 'Bags & Gear' },
    { label: 'Sale', value: 'Sale' },
    { label: 'About Us', value: 'About' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-2xs font-sans">
      
      {/* TIER 1: Main Header (North Face exact layout from Screenshot) */}
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-12">
        <div className="h-20 flex items-center justify-between gap-4">
          
          {/* Left: Original Name MOTIVE with [M] Monogram */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onSelectCategory('Shop the Season')}
              className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer group"
            >
              {/* Original [M] Monogram Badge */}
              <div className="w-9 h-9 bg-black text-white flex items-center justify-center font-display font-black text-lg italic leading-none rounded-none shadow-xs group-hover:bg-neutral-800 transition-colors">
                <span>M</span>
              </div>
              
              {/* Original Name: MOTIVE */}
              <span className="font-display font-black text-2xl tracking-tight text-black uppercase block leading-none">
                MOTIVE
              </span>
            </button>
          </div>

          {/* Center: Navigation Links matching reference screenshot */}
          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-neutral-900">
            {mainNavItems.map((item) => {
              const isActive = activeCategory === item.value;
              return (
                <button
                  key={item.label}
                  onClick={() => onSelectCategory(item.value)}
                  className={`relative py-2 text-[14px] font-medium tracking-normal transition-colors whitespace-nowrap shrink-0 focus:outline-none cursor-pointer ${
                    isActive
                      ? 'text-black'
                      : 'text-neutral-900 hover:text-black'
                  }`}
                >
                  <span>{item.label}</span>
                  {/* Active underline indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-black transition-all" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Search, User, Bag Icons matching Screenshot */}
          <div className="flex items-center gap-3 sm:gap-4 xl:gap-6 shrink-0">
            
            {/* Search Icon */}
            <div className="relative">
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setTimeout(() => searchInputRef.current?.focus(), 50);
                }}
                className="p-1.5 text-neutral-900 hover:text-black transition-colors cursor-pointer"
                aria-label="Search store"
                title="Search"
              >
                <Search className="w-5 h-5 stroke-[1.75]" />
              </button>

              {/* Search input flyout */}
              {searchOpen && (
                <div className="absolute right-0 mt-3 w-72 sm:w-80 bg-white border border-neutral-300 shadow-xl p-3 z-50">
                  <div className="relative flex items-center">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => onSearchChange(e.target.value)}
                      placeholder="Search jackets, fleece, sneakers..."
                      className="w-full pl-9 pr-7 py-2 bg-neutral-100 text-xs font-medium text-neutral-900 outline-none border border-transparent focus:border-black rounded-none"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => onSearchChange('')}
                        className="absolute right-2 text-neutral-400 hover:text-black"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Account Icon */}
            <button
              onClick={onOpenAccount}
              className="p-1.5 text-neutral-900 hover:text-black transition-colors cursor-pointer"
              aria-label="My Account"
              title="My Account"
            >
              <User className="w-5 h-5 stroke-[1.75]" />
            </button>

            {/* Shopping Bag Icon with Live Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-1.5 text-neutral-900 hover:text-black transition-colors cursor-pointer"
              aria-label={`Shopping bag with ${cartCount} items`}
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-black text-white text-[10px] font-mono font-bold rounded-full flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-neutral-900 hover:text-black"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* TIER 2: Slogan Bar with Quick Filter Buttons (The North Face Layout) */}
      <div className="border-t border-neutral-200 bg-white">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-4">
          
          {/* Left: Brand Slogan */}
          <div className="flex items-center">
            <h2 className="font-display font-black text-xl sm:text-2xl text-black tracking-tight uppercase leading-none">
              FIND WHAT MOVES YOU™
            </h2>
          </div>

          {/* Right: 3 Dark Quick Filter Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => onSelectQuickFilter && onSelectQuickFilter('Top Jackets')}
              className="px-4 py-2 bg-[#222222] hover:bg-black text-white text-xs font-bold rounded-xs transition-colors shadow-2xs whitespace-nowrap cursor-pointer"
            >
              Top Jackets
            </button>
            <button
              onClick={() => onSelectQuickFilter && onSelectQuickFilter('Go-to Fleece')}
              className="px-4 py-2 bg-[#222222] hover:bg-black text-white text-xs font-bold rounded-xs transition-colors shadow-2xs whitespace-nowrap cursor-pointer"
            >
              Go-to Fleece
            </button>
            <button
              onClick={() => onSelectQuickFilter && onSelectQuickFilter('Winter Boots')}
              className="px-4 py-2 bg-[#222222] hover:bg-black text-white text-xs font-bold rounded-xs transition-colors shadow-2xs whitespace-nowrap cursor-pointer"
            >
              Winter Boots
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-6 py-6 space-y-4">
          <div className="space-y-1">
            {mainNavItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  onSelectCategory(item.value);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left py-2.5 px-3 text-sm font-semibold transition-colors flex items-center justify-between ${
                  activeCategory === item.value
                    ? 'bg-black text-white'
                    : 'text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 opacity-60" />
              </button>
            ))}
          </div>

          <div className="pt-2">
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search gear..."
                className="w-full pl-9 pr-4 py-2 bg-neutral-100 text-xs font-medium text-neutral-900 border border-neutral-200 outline-none"
              />
            </div>
          </div>
        </div>
      )}

    </header>
  );
};
