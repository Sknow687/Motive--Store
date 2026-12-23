import React, { useState } from 'react';
import { X, ShoppingBag, Check, ShieldCheck, RefreshCw, Truck } from 'lucide-react';
import { Product, ColorSwatch } from '../types';
import { ProductSilhouette } from './ProductSilhouette';

interface ProductQuickViewModalProps {
  product: Product | null;
  initialColor?: ColorSwatch;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, color: ColorSwatch, size: string) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  initialColor,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  if (!isOpen || !product) return null;

  const [selectedColor, setSelectedColor] = useState<ColorSwatch>(initialColor || product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-white border border-neutral-200 shadow-2xl rounded-sm overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Crisp Square Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-sm bg-white/90 hover:bg-neutral-100 text-neutral-900 border border-neutral-200 flex items-center justify-center transition-colors focus:outline-none"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Silhouette Showcase Area with Interactive Graphic */}
        <div className="w-full md:w-1/2 bg-gradient-to-b from-neutral-100 to-neutral-200/70 p-8 flex flex-col items-center justify-center relative min-h-[340px]">
          <div className="w-64 h-64 flex items-center justify-center">
            <ProductSilhouette
              silhouette={product.silhouette}
              color={selectedColor}
              className="scale-110"
            />
          </div>

          {/* Colorway Label Badge */}
          <div className="mt-4 px-3 py-1 bg-white/80 backdrop-blur-xs border border-neutral-200/80 rounded-xs text-[11px] font-mono tracking-wider text-neutral-700">
            COLORWAY: <span className="font-bold text-neutral-900">{selectedColor.name.toUpperCase()}</span>
          </div>
        </div>

        {/* Right: Technical Details & Purchase Controls */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[500px] md:max-h-[90vh]">
          <div>
            {/* Tag & Category */}
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-neutral-500 mb-2">
              <span>{product.category}</span>
              <span>·</span>
              <span>{product.gender}</span>
              {product.tag && (
                <>
                  <span>·</span>
                  <span className="text-neutral-900 font-bold">{product.tag}</span>
                </>
              )}
            </div>

            {/* Product Title */}
            <h2 className="font-display font-bold text-2xl text-neutral-950 tracking-tight">
              {product.name}
            </h2>

            {/* Price */}
            <div className="mt-2 text-xl font-mono font-bold text-neutral-950 tabular-nums">
              ${product.price}
            </div>

            {/* Description */}
            <p className="mt-3 text-xs text-neutral-600 leading-relaxed">
              {product.description}
            </p>

            {/* Colorway Selection (Square Swatches) */}
            <div className="mt-6">
              <label className="text-[11px] font-mono font-bold tracking-wider uppercase text-neutral-900 block mb-2">
                Colorway: <span className="text-neutral-500 font-normal">{selectedColor.name}</span>
              </label>
              <div className="flex items-center gap-2.5">
                {product.colors.map((color) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-6 h-6 rounded-[2px] transition-all flex items-center justify-center ${
                        isSelected
                          ? 'ring-2 ring-neutral-950 ring-offset-2 scale-105'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white shadow-xs" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] font-mono font-bold tracking-wider uppercase text-neutral-900">
                  Select Size
                </label>
                <span className="text-[11px] font-mono text-neutral-400">
                  {product.specs.fit}
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 text-xs font-mono font-semibold rounded-xs border transition-all ${
                        isSelected
                          ? 'bg-neutral-950 text-white border-neutral-950'
                          : 'bg-white text-neutral-800 border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Garment Technical Specs Breakdown */}
            <div className="mt-6 pt-4 border-t border-neutral-100 space-y-2 text-xs">
              <div className="flex justify-between py-1 text-neutral-600">
                <span className="text-neutral-400 font-mono text-[11px]">MATERIAL</span>
                <span className="font-medium text-neutral-900 text-right">{product.specs.material}</span>
              </div>
              <div className="flex justify-between py-1 text-neutral-600">
                <span className="text-neutral-400 font-mono text-[11px]">WEIGHT</span>
                <span className="font-medium text-neutral-900 text-right">{product.specs.weight}</span>
              </div>
              <div className="flex justify-between py-1 text-neutral-600">
                <span className="text-neutral-400 font-mono text-[11px]">PROTECTION</span>
                <span className="font-medium text-neutral-900 text-right">{product.specs.weatherproofing}</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-8 pt-4 border-t border-neutral-100 space-y-3">
            <button
              onClick={handleAdd}
              className={`w-full py-3.5 px-6 font-display font-bold text-xs uppercase tracking-widest rounded-xs transition-all flex items-center justify-center gap-2 shadow-sm ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-neutral-950 hover:bg-neutral-800 text-white active:scale-[0.98]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag — ${product.price}</span>
                </>
              )}
            </button>

            {/* Reassurance strip */}
            <div className="flex items-center justify-around text-[10.5px] font-mono text-neutral-500 pt-1">
              <span className="flex items-center gap-1">
                <Truck className="w-3 h-3 text-neutral-400" /> Free Expedited Shipping
              </span>
              <span className="flex items-center gap-1">
                <RefreshCw className="w-3 h-3 text-neutral-400" /> 30-Day Free Trial
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
