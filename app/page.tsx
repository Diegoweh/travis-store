"use client";

import { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products, categories } from "./data/products";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Main app window */}
      <main className="flex-1 p-3 sm:p-6 md:p-8">
        <div className="max-w-6xl mx-auto win98-app-window overflow-hidden">

          {/* Hero title bar */}
          <div className="win98-titlebar px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                <span className="win98-btn-close w-3 h-3 rounded-sm" />
                <span className="win98-btn-min w-3 h-3 rounded-sm" />
                <span className="win98-btn-max w-3 h-3 rounded-sm" />
              </div>
              <span className="text-white font-bold text-sm tracking-wide">
                Travis Store — Product Catalog
              </span>
            </div>
            <span className="text-white/70 text-xs hidden sm:block">
              {filtered.length} item{filtered.length !== 1 ? "s" : ""} found
            </span>
          </div>

          {/* Toolbar */}
          <div className="bg-[#d4d0c8] px-4 py-3 border-b-2 border-b-[#808080] border-t border-t-white flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-sm flex items-center justify-center text-white font-black text-xl"
                style={{ background: "linear-gradient(135deg, #3D87CF, #1a5fa8)" }}
              >
                T
              </div>
              <div>
                <h1 className="font-black text-base text-gray-900 leading-none">Travis Store</h1>
                <p className="text-xs text-gray-500 mt-0.5">Quality products, great prices</p>
              </div>
            </div>

            {/* Search bar */}
            <div className="win98-inset flex items-center gap-2 bg-white px-3 py-1.5 w-full sm:w-64">
              <span className="text-gray-400 text-sm">🔍</span>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 text-sm outline-none bg-transparent text-gray-800 placeholder-gray-400"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="text-gray-400 hover:text-gray-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Product grid */}
          <div className="bg-[#d4d0c8] p-4">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="win98-window py-16 text-center">
                <div className="win98-titlebar px-3 py-1.5 mb-4">
                  <span className="text-white text-xs font-bold">No Results</span>
                </div>
                <p className="text-4xl mb-3">🔍</p>
                <p className="text-gray-600 font-semibold">No products found</p>
                <p className="text-gray-400 text-sm mt-1">Try a different search or category</p>
                <button
                  onClick={() => { setSearch(""); setActiveCategory("All"); }}
                  className="win98-btn mt-4 px-4 py-2 text-sm font-semibold bg-[#d4d0c8] hover:bg-[#c8c5bc] text-gray-800 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {/* Status bar */}
          <div className="win98-statusbar px-4 py-1.5 flex items-center justify-between gap-4 text-xs text-gray-600">
            <div className="flex items-center gap-4">
              <span className="win98-inset px-2 py-0.5">
                {filtered.length} item{filtered.length !== 1 ? "s" : ""}
              </span>
              <span className="win98-inset px-2 py-0.5 hidden sm:block">
                Category: {activeCategory}
              </span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <span>🔒 Secure Shopping</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 px-6 text-center">
        <div className="inline-block win98-window px-6 py-3">
          <div className="win98-titlebar px-2 py-1 mb-2">
            <span className="text-white text-xs font-bold">About Travis Store</span>
          </div>
          <p className="text-xs text-gray-600">
            © 2025 Travis Store · Products fulfilled via Amazon &amp; eBay
          </p>
        </div>
      </footer>
    </div>
  );
}
