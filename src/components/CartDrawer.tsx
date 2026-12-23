import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Check, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import { CartItem, MotiveUser } from '../types';
import { ProductSilhouette } from './ProductSilhouette';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  user: MotiveUser | null;
  onOpenAuth: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  user,
  onOpenAuth,
}) => {
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState<string | null>(null);

  if (!isOpen) return null;

  const rawSubtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountRate = user?.discountPercent ? user.discountPercent / 100 : 0;
  const discountAmount = rawSubtotal * discountRate;
  const subtotal = rawSubtotal - discountAmount;
  const freeShippingThreshold = 150;
  const shippingRemaining = Math.max(0, freeShippingThreshold - subtotal);
  const isFreeShipping = subtotal >= freeShippingThreshold || !!user;

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      const orderId = `MV-${Math.floor(10000 + Math.random() * 90000)}`;
      setOrderComplete(orderId);
      onClearCart();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-neutral-950/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-neutral-200">
          
          {/* Header */}
          <div className="p-5 border-b border-neutral-200 flex items-center justify-between bg-neutral-50/50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-neutral-900" />
              <h2 className="font-display font-bold text-base uppercase tracking-wider text-neutral-950">
                Your Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-sm border border-neutral-200 hover:bg-neutral-100 flex items-center justify-center text-neutral-700 transition-colors"
              aria-label="Close bag drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Free Shipping & Member Meter */}
          <div className="bg-neutral-100 px-5 py-3 border-b border-neutral-200 text-xs font-mono">
            {isFreeShipping ? (
              <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                <Truck className="w-3.5 h-3.5 text-emerald-600" />
                <span>You unlocked Free Expedited Shipping!</span>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center text-neutral-700 mb-1">
                  <span>Add ${shippingRemaining.toFixed(0)} for Free Expedited Shipping</span>
                  <span className="font-bold text-neutral-900">{Math.round((subtotal / freeShippingThreshold) * 100)}%</span>
                </div>
                <div className="w-full h-1 bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-neutral-950 transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Member Banner or Join prompt */}
          {!user && (
            <div 
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="bg-neutral-950 text-white px-5 py-2.5 flex items-center justify-between cursor-pointer hover:bg-neutral-900 transition-colors"
            >
              <div className="flex items-center gap-2 text-xs">
                <span className="w-4 h-4 rounded-xs bg-white text-neutral-950 font-bold flex items-center justify-center text-[10px]">[M]</span>
                <span className="font-mono">Have Motive Pass? Save 15% now</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-neutral-300" />
            </div>
          )}

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5">
            {orderComplete ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Check className="w-7 h-7 stroke-[3]" />
                </div>
                <div>
                  <h3 className="font-display font-black text-xl text-neutral-950">
                    Order {orderComplete} Confirmed
                  </h3>
                  <p className="text-xs text-neutral-500 font-mono mt-1">
                    Preparing shipment. Tracking link dispatched.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setOrderComplete(null);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-neutral-950 text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xs hover:bg-neutral-800"
                >
                  Continue Exploring
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="py-16 flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="font-display font-semibold text-neutral-900 text-base">
                  Your bag is currently empty
                </p>
                <p className="text-xs text-neutral-500 max-w-xs">
                  Discover new rotation drops in footwear, articulated jackets, and technical movement gear.
                </p>
              </div>
            ) : (
              <div className="space-y-4 divide-y divide-neutral-100">
                {items.map((item) => (
                  <div key={item.id} className="pt-4 first:pt-0 flex gap-4">
                    {/* SVG Silhouette Miniature with active colorway */}
                    <div className="w-20 h-20 bg-neutral-100 rounded-xs p-2 flex items-center justify-center shrink-0 border border-neutral-200/80">
                      <ProductSilhouette
                        silhouette={item.silhouette}
                        color={item.selectedColor}
                        className="scale-90"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-display font-bold text-xs text-neutral-950 leading-tight">
                            {item.name}
                          </h4>
                          <span className="font-mono text-xs font-bold text-neutral-950 tabular-nums">
                            ${item.price * item.quantity}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-500 font-mono mt-0.5">
                          {item.selectedColor.name} · Size {item.selectedSize}
                        </p>
                      </div>

                      {/* Quantity Controls & Remove */}
                      <div className="flex items-center justify-between mt-2 pt-1">
                        <div className="flex items-center border border-neutral-200 rounded-xs bg-white">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1 hover:bg-neutral-100 text-neutral-700 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-mono font-semibold text-neutral-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1 hover:bg-neutral-100 text-neutral-700 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-neutral-400 hover:text-red-600 transition-colors text-xs flex items-center gap-1 font-mono"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {items.length > 0 && !orderComplete && (
            <div className="p-5 border-t border-neutral-200 bg-neutral-50 space-y-3">
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-bold text-neutral-900">${rawSubtotal.toFixed(2)}</span>
                </div>

                {user?.discountPercent && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Motive Pass Member Discount (15%)</span>
                    <span className="tabular-nums">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-neutral-600">
                  <span>Expedited Shipping</span>
                  <span className="tabular-nums">{isFreeShipping ? 'FREE' : '$12.00'}</span>
                </div>

                <div className="pt-2 border-t border-neutral-200 flex justify-between text-sm font-bold text-neutral-950">
                  <span className="font-display">Total</span>
                  <span className="font-mono tabular-nums">
                    ${(subtotal + (isFreeShipping ? 0 : 12)).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full py-3.5 px-4 bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-700 text-white font-display font-bold text-xs uppercase tracking-widest rounded-xs transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-[0.99]"
              >
                {checkingOut ? (
                  <span className="animate-pulse">Authorizing Shipment...</span>
                ) : (
                  <>
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
