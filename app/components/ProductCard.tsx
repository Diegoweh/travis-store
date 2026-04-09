"use client";

import Image from "next/image";
import { Product } from "../data/products";

const AmazonIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.699-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.052-.872-1.238-1.276-1.814-2.106-1.734 1.767-2.962 2.297-5.209 2.297-2.66 0-4.731-1.641-4.731-4.925 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.095V6.41c0-.677.051-1.476-.346-2.059-.346-.522-.994-.738-1.568-.738-1.064 0-2.015.547-2.249 1.679-.047.254-.231.505-.484.517l-2.71-.293c-.228-.052-.481-.236-.416-.586C7.45 2.548 9.88 1.5 12.037 1.5c1.104 0 2.546.293 3.42 1.127 1.104 1.031.998 2.408.998 3.908v3.542c0 1.065.44 1.533.854 2.108.144.204.176.447-.009.599l-2.156 1.011zm3.186-14.373C18.001 1.481 15.838.5 12.047.5 8.255.5 4.95 1.856 3.039 4.388c-.271.359-.197.845.174 1.086l2.265 1.481c.37.242.868.162 1.101-.198.838-1.206 2.116-1.917 3.468-1.917 1.255 0 2.42.406 3.28 1.143.858.737 1.229 1.652 1.229 2.628v.415c-2.63.26-5.49 1.025-7.282 3.016-.756.843-1.189 1.941-1.189 3.071 0 3.103 2.425 5.375 5.615 5.375 1.886 0 3.695-.74 5.132-2.108.438.575.942 1.124 1.579 1.683.227.198.558.193.778-.015l2.137-1.987c.225-.209.237-.556.027-.775-.79-.857-1.059-1.315-1.059-3.069V8.158c0-1.918-.195-3.474-1.526-4.736z" />
  </svg>
);

const EbayIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.025 11.401c0-1.89 1.07-2.847 2.848-2.847 1.656 0 2.7.912 2.7 2.847v.27H4.42v.12c0 .968.497 1.51 1.453 1.51.72 0 1.214-.316 1.41-.89h1.23c-.24 1.153-1.174 1.78-2.64 1.78-1.87 0-2.848-.973-2.848-2.79zm1.395-.444h2.833c-.03-.78-.55-1.23-1.394-1.23-.844 0-1.395.465-1.44 1.23zm6.028 3.082V9.22h1.275v.525c.345-.404.915-.66 1.604-.66 1.47 0 2.385.99 2.385 2.535 0 1.544-.9 2.56-2.37 2.56-.674 0-1.244-.255-1.59-.66v2.52h-1.304zm1.275-1.813c0 .988.48 1.523 1.29 1.523.78 0 1.259-.52 1.259-1.523 0-.975-.48-1.5-1.274-1.5-.824 0-1.275.54-1.275 1.5zm3.836-1.8V9.22h.915V8.23h1.305v.99h1.154v1.005h-1.154v2.325c0 .435.18.615.63.615h.524v.975h-.855c-1.08 0-1.604-.42-1.604-1.47V10.426h-.915zm3.585 1.8c0-1.561.945-2.625 2.52-2.625s2.52 1.064 2.52 2.625c0 1.56-.945 2.625-2.52 2.625s-2.52-1.065-2.52-2.625zm1.29 0c0 .99.48 1.545 1.23 1.545s1.23-.555 1.23-1.545-.48-1.545-1.23-1.545-1.23.555-1.23 1.545z" />
  </svg>
);

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const platformLabel = product.platform === "amazon" ? "Buy on Amazon" : "Buy on eBay";
  const platformColor =
    product.platform === "amazon"
      ? "bg-[#FF9900] hover:bg-[#e68a00] text-black"
      : "bg-[#E53238] hover:bg-[#c72b30] text-white";

  return (
    <div className="win98-window flex flex-col group transition-transform duration-150 hover:-translate-y-0.5">
      {/* Window title bar */}
      <div className="win98-titlebar flex items-center gap-2 px-2 py-1.5 select-none">
        <div className="flex gap-1">
          <span className="win98-btn-close w-3 h-3 rounded-sm cursor-pointer" />
          <span className="win98-btn-min w-3 h-3 rounded-sm cursor-pointer" />
          <span className="win98-btn-max w-3 h-3 rounded-sm cursor-pointer" />
        </div>
        <span className="text-white text-xs font-bold tracking-wide truncate flex-1">
          {product.category} — {product.name}
        </span>
        {product.badge && (
          <span className="text-[10px] font-bold bg-yellow-300 text-black px-1.5 py-0.5 rounded-sm leading-none">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product image */}
      <div className="relative overflow-hidden bg-gray-100 win98-inset">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={220}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3 gap-3 bg-[#d4d0c8]">
        <div>
          <h3 className="font-bold text-sm text-gray-900 leading-snug">{product.name}</h3>
          <p className="text-xs text-gray-600 mt-1 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-extrabold text-[#3D87CF]">{product.price}</span>
          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`win98-btn flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-sm ${platformColor} transition-colors duration-150`}
          >
            {product.platform === "amazon" ? <AmazonIcon /> : <EbayIcon />}
            {platformLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
