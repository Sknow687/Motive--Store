import React, { useState } from 'react';
import { Heart, ExternalLink, Check, ShoppingBag } from 'lucide-react';
import { Product, ColorSwatch } from '../types';
import { ProductSilhouette } from './ProductSilhouette';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, color: ColorSwatch, size: string) => void;
  onOpenQuickView: (product: Product, initialColor: ColorSwatch) => void;
  isSaved?: boolean;
  onToggleSave?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onOpenQuickView,
  isSaved = false,
  onToggleSave,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorSwatch>(product.colors[0]);
  const [isHovered, setIsHovered] = useState(false);
  const [viewMode, setViewMode] = useState<'placeholder' | 'silhouette'>('placeholder');

  const handleAmazonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.amazonUrl) {
      window.open(product.amazonUrl, '_blank', 'noopener,noreferrer');
    } else {
      const defaultSize = product.sizes[0];
      onAddToCart(product, selectedColor, defaultSize);
    }
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleSave) {
      onToggleSave(product.id);
    }
  };

  return (
    <div
      className="group flex flex-col bg-white overflow-hidden cursor-pointer transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpenQuickView(product, selectedColor)}
    >
      {/* Light Gray Square Container (Exact match to Screenshots) */}
      <div className="relative w-full aspect-square bg-[#f3f4f6] flex flex-col items-center justify-center p-6 overflow-hidden">
        
        {/* Heart Wishlist Icon in Top Right */}
        <button
          onClick={handleHeartClick}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-neutral-900 flex items-center justify-center shadow-xs transition-transform active:scale-90 cursor-pointer"
          aria-label={isSaved ? 'Remove from saved' : 'Save product'}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-red-600 text-red-600' : 'text-neutral-900 stroke-[1.75]'
            }`}
          />
        </button>

        {/* Center: [M] Monogram + "Image coming soon" (Exact match to screenshots) */}
        {/* When hovered or when user clicks a swatch, smoothly reveal the dynamic SVG silhouette or keep crisp emblem */}
        <div className="flex flex-col items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105">
          {viewMode === 'silhouette' || isHovered ? (
            <div className="w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
              <ProductSilhouette
                silhouette={product.silhouette}
                color={selectedColor}
                isHovered={isHovered}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-2 select-none">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-xs shadow-md">
                <span className="font-display font-black text-xl italic tracking-tighter">M</span>
              </div>
              <span className="text-[11px] font-sans text-neutral-600 tracking-wide font-medium">
                Image coming soon
              </span>
            </div>
          )}
        </div>

        {/* View mode toggle prompt on bottom of image box */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-mono text-neutral-500">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setViewMode(viewMode === 'placeholder' ? 'silhouette' : 'placeholder');
            }}
            className="hover:text-black underline underline-offset-2"
          >
            {viewMode === 'placeholder' ? 'Preview 3D Silhouette' : 'Show Monogram'}
          </button>
          <span>{selectedColor.name}</span>
        </div>
      </div>

      {/* Product Details Section (Matching Screenshots 2, 3, 4, 5, 6) */}
      <div className="pt-3 pb-1 flex flex-col justify-between space-y-2 bg-white">
        
        {/* Interactive Square Color Swatches */}
        <div className="flex items-center gap-1.5 pt-1" onClick={(e) => e.stopPropagation()}>
          {product.colors.map((color) => {
            const isSelected = selectedColor.name === color.name;
            return (
              <button
                key={color.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(color);
                  setViewMode('silhouette');
                }}
                onMouseEnter={() => {
                  setSelectedColor(color);
                  setViewMode('silhouette');
                }}
                className={`w-3.5 h-3.5 rounded-[2px] transition-all cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-black ring-offset-1 scale-110'
                    : 'opacity-70 hover:opacity-100 hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
                aria-label={`Select ${color.name} color`}
              />
            );
          })}
          <span className="text-[10px] text-neutral-400 font-mono ml-1">
            {product.colors.length} colors
          </span>
        </div>

        {/* Product Title (Bold Uppercase Black) */}
        <div>
          <h3 className="font-display font-black text-sm sm:text-base text-neutral-950 uppercase tracking-tight leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-neutral-500 font-sans mt-0.5">
            {product.brand}
          </p>
        </div>

        {/* Full-Width Solid Black Bar: VIEW ON AMAZON */}
        <div className="pt-2">
          <button
            onClick={handleAmazonClick}
            className="w-full py-3 bg-black hover:bg-neutral-800 text-white font-display font-black text-xs uppercase tracking-wider rounded-none transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.99]"
          >
            <span>VIEW ON AMAZON</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </button>
        </div>

      </div>
    </div>
  );
};
