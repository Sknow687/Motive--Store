import React, { useState, useMemo, useRef } from 'react';
import { PRODUCTS } from './data/products';
import { ProductCard } from './components/ProductCard';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { MarqueeTicker } from './components/MarqueeTicker';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';

/**
 * @param {{
 *   onOpenPass?: () => void;
 *   onAddToCart?: (product: any, color: any, size: string) => void;
 *   searchQuery?: string;
 *   activeCategory?: string;
 *   quickFilter?: string | null;
 *   onSelectCategory?: (category: any) => void;
 *   onSelectQuickFilter?: (filter: 'Top Jackets' | 'Go-to Fleece' | 'Winter Boots') => void;
 *   savedProductIds?: string[];
 *   onToggleSave?: (productId: string) => void;
 * }} props
 */
export default function Motive({
  onOpenPass,
  onAddToCart,
  searchQuery = '',
  activeCategory = 'Shop the Season',
  quickFilter = null,
  onSelectCategory,
  onSelectQuickFilter,
  savedProductIds = [],
  onToggleSave,
}) {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewInitialColor, setQuickViewInitialColor] = useState(undefined);
  const catalogRef = useRef(null);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Quick filter takes precedence if active
      if (quickFilter === 'Top Jackets') {
        if (product.silhouette !== 'jacket' && !product.name.toLowerCase().includes('jacket') && !product.name.toLowerCase().includes('parka')) {
          return false;
        }
      } else if (quickFilter === 'Go-to Fleece') {
        if (product.silhouette !== 'pant' && product.silhouette !== 'vest' && product.silhouette !== 'tee') {
          return false;
        }
      } else if (quickFilter === 'Winter Boots') {
        if (product.category !== 'Footwear' && product.silhouette !== 'runner' && product.silhouette !== 'trail-shoe') {
          return false;
        }
      } else {
        // Standard category filter
        if (activeCategory === "Men's") {
          if (product.gender !== 'Men' && product.gender !== 'Unisex' && !product.secondaryCategories.includes("Men's")) {
            return false;
          }
        } else if (activeCategory === "Women's") {
          if (product.gender !== 'Women' && product.gender !== 'Unisex' && !product.secondaryCategories.includes("Women's")) {
            return false;
          }
        } else if (activeCategory === 'Kids') {
          if (product.gender !== 'Kids' && product.gender !== 'Unisex') {
            return false;
          }
        } else if (activeCategory === 'Footwear') {
          if (product.category !== 'Footwear' && !product.secondaryCategories.includes('Footwear')) {
            return false;
          }
        } else if (activeCategory === 'Bags & Gear') {
          if (product.category !== 'Bags & Gear') {
            return false;
          }
        } else if (activeCategory === 'Sale') {
          if (product.price >= 300) {
            return false;
          }
        }
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inName = product.name.toLowerCase().includes(q);
        const inBrand = product.brand.toLowerCase().includes(q);
        const inSub = product.subtitle.toLowerCase().includes(q);
        const inCat = product.category.toLowerCase().includes(q);
        if (!inName && !inBrand && !inSub && !inCat) {
          return false;
        }
      }

      return true;
    });
  }, [activeCategory, quickFilter, searchQuery]);

  return (
    <div className="w-full bg-white text-neutral-900 font-sans">
      
      {/* Cinematic North Face Inspired Alpine Hero (Pure CSS & SVG, Zero Photos) */}
      <HeroSection
        onSelectCategory={(cat) => {
          if (onSelectCategory) onSelectCategory(cat);
          scrollToCatalog();
        }}
      />

      {/* 60fps Marquee Ticker */}
      <MarqueeTicker onOpenPass={onOpenPass} />

      {/* Product Catalog Section */}
      <section id="catalog-section" ref={catalogRef} className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        
        {/* Section Header */}
        <div className="pb-8 border-b border-neutral-200 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-black uppercase tracking-tight">
              {quickFilter ? quickFilter.toUpperCase() : activeCategory === 'Shop the Season' ? 'FEATURED GEAR & APPAREL' : activeCategory.toUpperCase()}
            </h2>
            <p className="text-xs text-neutral-500 font-mono mt-1">
              Showing {filteredProducts.length} items · Handpicked for the way you move
            </p>
          </div>
          
          {quickFilter && (
            <button
              onClick={() => onSelectCategory && onSelectCategory('Shop the Season')}
              className="text-xs font-mono text-neutral-500 hover:text-black underline underline-offset-4 cursor-pointer"
            >
              Clear quick filter
            </button>
          )}
        </div>

        {/* 2-Column Product Grid (North Face / Motive layout) */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-neutral-50 border border-neutral-200 p-8 space-y-3 mt-6">
            <h3 className="font-display font-bold text-lg text-neutral-950">
              No products found
            </h3>
            <p className="text-xs text-neutral-500">
              No products match this selection. Try choosing another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSaved={savedProductIds.includes(product.id)}
                onToggleSave={onToggleSave}
                onAddToCart={(prod, col, size) => {
                  if (onAddToCart) onAddToCart(prod, col, size);
                }}
                onOpenQuickView={(prod, col) => {
                  setQuickViewProduct(prod);
                  setQuickViewInitialColor(col);
                }}
              />
            ))}
          </div>
        )}

      </section>

      {/* Pure-White Editorial Footer */}
      <Footer
        onSelectCategory={onSelectCategory}
        onSelectQuickFilter={onSelectQuickFilter}
        onOpenPass={onOpenPass}
        onScrollToCatalog={scrollToCatalog}
      />

      {/* Quick View Detailed Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        initialColor={quickViewInitialColor}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(prod, col, size) => {
          if (onAddToCart) onAddToCart(prod, col, size);
        }}
      />
    </div>
  );
}
