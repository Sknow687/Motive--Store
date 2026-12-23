import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Plus, Minus, Info } from 'lucide-react';
import { CartItem, MotiveUser } from '../types';
import { PRODUCTS } from '../data/products';
import { ProductSilhouette } from './ProductSilhouette';

interface CartPageProps {
  items: CartItem[];
  user: MotiveUser | null;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onOpenPolicies: () => void;
  onNotify?: (message: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  items,
  user,
  onClose,
  onRemoveItem,
  onOpenAuth,
  onSignOut,
  onOpenPolicies,
  onNotify,
}) => {
  const [openAccordion, setOpenAccordion] = useState<'returns' | 'guarantee' | null>(null);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const getAmazonUrl = (item: CartItem) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return (
      product?.amazonUrl ||
      `https://www.amazon.com/s?k=${encodeURIComponent(`${item.brand} ${item.name}`)}`
    );
  };

  const handleOpenSavedLinks = () => {
    if (items.length === 0) return;
    const uniqueUrls = Array.from(new Set(items.map((item) => getAmazonUrl(item))));
    uniqueUrls.forEach((url) => {
      window.open(url, '_blank', 'noopener,noreferrer');
    });
    if (onNotify) {
      onNotify(
        uniqueUrls.length === 1
          ? 'Opened 1 Amazon partner link in a new tab'
          : `Opened ${uniqueUrls.length} Amazon partner links`
      );
    }
  };

  const toggleAccordion = (key: 'returns' | 'guarantee') => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <div className="w-full bg-white text-neutral-900 min-h-[calc(100vh-140px)] font-sans">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 pt-8 pb-20">
        {/* Top Row: Heading + Subtle Back Link */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[22px] font-semibold text-neutral-900 tracking-tight">
            Your Cart ({totalCount})
          </h1>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[13px] text-neutral-500 hover:text-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </button>
        </div>

        {/* 2-Column Split (65% Left / 35% Right) */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* LEFT COLUMN — 65% width */}
          <div className="w-full lg:w-[65%]">
            {items.length === 0 ? (
              <div className="min-h-[380px] flex flex-col items-center justify-center text-center px-6">
                <h2 className="text-[18px] font-medium text-neutral-900">
                  Your shopping Cart is empty
                </h2>
                <p className="text-[13px] text-neutral-500 mt-1.5 mb-5 max-w-sm">
                  Sign in to save or access saved items in your shopping Cart.
                </p>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="bg-neutral-900 hover:bg-black text-white text-[13px] font-semibold px-6 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                >
                  Sign In
                </button>
              </div>
            ) : (
              <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                {items.map((item) => {
                  const amazonUrl = getAmazonUrl(item);
                  return (
                    <div
                      key={item.id}
                      className="py-6 flex items-start gap-6"
                    >
                      {/* Sharp #F4F4F5 Thumbnail */}
                      <div className="w-28 h-28 bg-[#F4F4F5] rounded-none shrink-0 flex items-center justify-center p-3">
                        <ProductSilhouette
                          silhouette={item.silhouette}
                          color={item.selectedColor}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between min-h-[112px]">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="text-[14px] font-semibold text-neutral-900 uppercase tracking-tight leading-snug">
                                {item.name}
                              </h3>
                              <p className="text-[12px] text-neutral-500 mt-0.5">
                                {item.brand} · Size {item.selectedSize}
                                {item.quantity > 1 ? ` · Qty ${item.quantity}` : ''}
                              </p>
                            </div>
                            <span className="text-[14px] font-medium text-neutral-900 font-mono tabular-nums shrink-0">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>

                          {/* Color Swatch Row */}
                          <div className="mt-3 flex items-center gap-2 text-[12px] text-neutral-600">
                            <span
                              className="w-3.5 h-3.5 rounded-none border border-neutral-300 shrink-0"
                              style={{ backgroundColor: item.selectedColor.hex }}
                              aria-hidden="true"
                            />
                            <span>{item.selectedColor.name}</span>
                          </div>
                        </div>

                        {/* Actions: Buy on Amazon ↗ + Remove */}
                        <div className="mt-4 flex items-center gap-5">
                          <a
                            href={amazonUrl}
                            target="_blank"
                            rel="nofollow sponsored noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[13px] font-semibold text-neutral-900 hover:text-black underline underline-offset-4 transition-colors"
                          >
                            <span>Buy on Amazon</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="text-[12px] text-neutral-500 hover:text-red-600 transition-colors cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN — 35% width (3 Stacked Boxes + Accordions) */}
          <div className="w-full lg:w-[35%] space-y-4">
            {/* Top Box — Have an Account? */}
            <div className="bg-[#F7F7F8] rounded-md p-5 border border-neutral-200/70">
              <div className="flex items-start gap-4">
                {/* Circular MOTIVE / PASS Badge */}
                <div className="w-12 h-12 relative flex items-center justify-center shrink-0 mt-0.5">
                  <svg viewBox="0 0 100 100" className="w-full h-full select-none">
                    <defs>
                      <path
                        id="cartPassTopArc"
                        d="M 18,50 A 32,32 0 0,1 82,50"
                        fill="none"
                      />
                      <path
                        id="cartPassBottomArc"
                        d="M 22,50 A 28,28 0 0,0 78,50"
                        fill="none"
                      />
                    </defs>
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="2"
                    />
                    <text className="text-[9px] font-mono font-bold tracking-[0.22em] fill-neutral-950 uppercase">
                      <textPath href="#cartPassTopArc" startOffset="50%" textAnchor="middle">
                        MOTIVE
                      </textPath>
                    </text>
                    <text className="text-[9px] font-mono font-bold tracking-[0.22em] fill-neutral-950 uppercase">
                      <textPath href="#cartPassBottomArc" startOffset="50%" textAnchor="middle">
                        PASS
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-4 h-4 bg-black text-white flex items-center justify-center rounded-[1px]">
                      <span className="font-display font-black text-[9px] italic leading-none">
                        M
                      </span>
                    </div>
                  </div>
                </div>

                {/* Copy */}
                <div className="min-w-0">
                  {user ? (
                    <>
                      <h3 className="text-[14px] font-semibold text-neutral-900">
                        MOTIVE PASS Active
                      </h3>
                      <p className="text-[12px] text-neutral-600 mt-1 leading-relaxed truncate">
                        Signed in as {user.email}. Early drop access & saved rotation lists enabled.
                      </p>
                      <button
                        type="button"
                        onClick={onSignOut}
                        className="mt-2 text-[12px] font-medium text-neutral-900 underline underline-offset-2 hover:opacity-70 transition-opacity cursor-pointer"
                      >
                        Sign out
                      </button>
                    </>
                  ) : (
                    <>
                      <h3 className="text-[14px] font-semibold text-neutral-900">
                        Have an Account?
                      </h3>
                      <p className="text-[12px] text-neutral-600 mt-1 leading-relaxed">
                        Members get early access to limited drops, saved rotation lists, and exclusive member perks.
                      </p>
                      <button
                        type="button"
                        onClick={onOpenAuth}
                        className="mt-2 text-[12px] font-medium text-neutral-900 underline underline-offset-2 hover:opacity-70 transition-opacity cursor-pointer"
                      >
                        Sign in or sign up
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Middle Box — Order Summary */}
            <div className="bg-[#F7F7F8] rounded-md p-5 border border-neutral-200/70">
              <h3 className="text-[15px] font-semibold text-neutral-900 mb-4">
                Order Summary
              </h3>

              <div className="space-y-3 text-[12px]">
                <div className="flex items-center justify-between text-neutral-800">
                  <span>Saved Items ({totalCount})</span>
                  <span className="font-mono tabular-nums font-medium">
                    {totalCount}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 text-neutral-800">
                  <span className="inline-flex items-center gap-1 shrink-0">
                    Partner Fulfillment
                    <Info className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                  </span>
                  <span className="text-right font-medium text-neutral-900">
                    Direct via Amazon
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 text-neutral-800 pt-1">
                  <span className="inline-flex items-center gap-1 shrink-0">
                    Estimated Shipping
                    <Info className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                  </span>
                  <span className="text-right text-[11px] text-neutral-600 leading-snug">
                    Free via Amazon Prime eligible
                  </span>
                </div>
              </div>
            </div>

            {/* Full-Width Open Saved Links Button */}
            <div className="pt-1">
              <button
                type="button"
                disabled={items.length === 0}
                onClick={handleOpenSavedLinks}
                className={`w-full py-3 rounded-[4px] text-[13px] font-semibold transition-colors ${
                  items.length === 0
                    ? 'bg-neutral-300 text-neutral-600 cursor-not-allowed'
                    : 'bg-neutral-900 hover:bg-black text-white cursor-pointer'
                }`}
              >
                Open Saved Links
              </button>

              <p className="mt-3.5 text-[11px] leading-relaxed text-neutral-500 text-center px-2">
                By continuing, you agree to MOTIVE{' '}
                <button
                  type="button"
                  onClick={onOpenPolicies}
                  className="underline text-neutral-700 hover:text-black cursor-pointer"
                >
                  Terms & Conditions
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={onOpenPolicies}
                  className="underline text-neutral-700 hover:text-black cursor-pointer"
                >
                  Privacy Policy
                </button>
                .
              </p>
            </div>

            {/* Bottom Expandable Accordion Rows */}
            <div className="pt-3">
              <div className="border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => toggleAccordion('returns')}
                  className="w-full py-4 flex items-center justify-between text-left text-[15px] font-medium text-neutral-900 hover:text-black transition-colors cursor-pointer"
                  aria-expanded={openAccordion === 'returns'}
                >
                  <span>Return Policy</span>
                  {openAccordion === 'returns' ? (
                    <Minus className="w-4 h-4 text-neutral-700 shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-neutral-700 shrink-0" />
                  )}
                </button>
                {openAccordion === 'returns' && (
                  <p className="pb-4 text-[12px] leading-relaxed text-neutral-600">
                    All purchases are fulfilled directly through Amazon or verified retail partners. Returns and exchanges follow Amazon’s standard 30-day return window for eligible items in unworn condition with original packaging.
                  </p>
                )}
              </div>

              <div className="border-t border-b border-neutral-200">
                <button
                  type="button"
                  onClick={() => toggleAccordion('guarantee')}
                  className="w-full py-4 flex items-center justify-between text-left text-[15px] font-medium text-neutral-900 hover:text-black transition-colors cursor-pointer"
                  aria-expanded={openAccordion === 'guarantee'}
                >
                  <span>Partner Authenticity Guarantee</span>
                  {openAccordion === 'guarantee' ? (
                    <Minus className="w-4 h-4 text-neutral-700 shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-neutral-700 shrink-0" />
                  )}
                </button>
                {openAccordion === 'guarantee' && (
                  <p className="pb-4 text-[12px] leading-relaxed text-neutral-600">
                    Every silhouette curated on MOTIVE links strictly to official brand storefronts or verified retail partners, backed by partner buyer protection and authenticity checks.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
