"use client";

import { useState } from "react";

interface NavbarProps {
  onCategoryChange: (category: string) => void;
  activeCategory: string;
  categories: string[];
}

export default function Navbar({ onCategoryChange, activeCategory, categories }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="win98-taskbar sticky top-0 z-50">
      {/* Top title bar */}
      <div className="win98-titlebar px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* "Start" button style logo */}
          <button className="win98-btn flex items-center gap-2 px-3 py-1 text-white font-bold text-sm bg-[#3D87CF] border border-[#5aa3e8] hover:bg-[#4a9de0] transition-colors">
            <span className="text-base leading-none">🪟</span>
            <span className="tracking-wide">Travis Store</span>
          </button>
          <span className="hidden sm:block text-white/60 text-xs">
            Your trusted online shop
          </span>
        </div>

        {/* Desktop nav actions */}
        <div className="hidden md:flex items-center gap-2 text-white text-xs">
          <span className="win98-status-bar-item px-3 py-1">📦 Free Shipping on $50+</span>
          <span className="win98-status-bar-item px-3 py-1">⭐ 4.9 Rating</span>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden win98-btn px-2 py-1 text-white text-sm"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Category tabs */}
      <div className={`bg-[#d4d0c8] border-t-2 border-white border-b-2 border-b-[#808080] overflow-x-auto ${menuOpen ? "block" : "hidden md:flex"}`}>
        <div className="flex items-center gap-0 px-3 py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onCategoryChange(cat);
                setMenuOpen(false);
              }}
              className={`px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-100 border-t border-x rounded-t-sm
                ${
                  activeCategory === cat
                    ? "bg-[#d4d0c8] border-gray-400 border-b-[#d4d0c8] text-gray-900 mb-[-1px] pb-[9px]"
                    : "bg-[#bab8b0] border-transparent text-gray-600 hover:bg-[#c8c5bc] hover:text-gray-800"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
