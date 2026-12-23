import React, { useState } from 'react';
import { X, ChevronRight, User, Heart, Settings, LogOut, ArrowLeft } from 'lucide-react';
import { MotiveUser } from '../types';

interface AccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: MotiveUser | null;
  onOpenSignIn: () => void;
  onSignOut: () => void;
  savedCount: number;
  onViewSaved: () => void;
}

export const AccountDrawer: React.FC<AccountDrawerProps> = ({
  isOpen,
  onClose,
  user,
  onOpenSignIn,
  onSignOut,
  savedCount,
  onViewSaved,
}) => {
  const [currentView, setCurrentView] = useState<'menu' | 'settings'>('menu');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-2xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-xs sm:max-w-sm bg-white shadow-2xl flex flex-col border-l border-neutral-200">
          
          {/* Header (Screenshot 7: "My Account" with square X button) */}
          <div className="p-5 border-b border-neutral-200 flex items-center justify-between">
            {currentView === 'settings' ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentView('menu')}
                  className="p-1 hover:bg-neutral-100 rounded-sm text-neutral-600"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-black text-white flex items-center justify-center font-bold text-xs italic">
                    M
                  </div>
                  <h3 className="font-display font-black text-sm uppercase tracking-wider text-black">
                    MOTIVE
                  </h3>
                </div>
              </div>
            ) : (
              <h2 className="font-sans font-bold text-base text-neutral-900">
                My Account
              </h2>
            )}

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-sm border border-neutral-300 hover:bg-neutral-100 flex items-center justify-center text-neutral-700 transition-colors cursor-pointer"
              aria-label="Close account menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="p-5 flex-1 overflow-y-auto space-y-4">
            
            {currentView === 'settings' ? (
              /* Account Settings View (Screenshot 9) */
              <div className="space-y-4 pt-2">
                <h3 className="font-display font-black text-lg uppercase tracking-tight text-black">
                  ACCOUNT SETTINGS
                </h3>
                {user ? (
                  <div className="space-y-4 text-xs">
                    <div className="p-3 bg-neutral-100 rounded-sm space-y-1">
                      <p className="text-neutral-500 font-mono text-[10px]">EMAIL ADDRESS</p>
                      <p className="font-semibold text-neutral-900">{user.email}</p>
                    </div>
                    <div className="p-3 bg-neutral-100 rounded-sm space-y-1">
                      <p className="text-neutral-500 font-mono text-[10px]">MEMBERSHIP</p>
                      <p className="font-semibold text-neutral-900">MOTIVE PASS ACTIVE (15% OFF)</p>
                    </div>
                    <button
                      onClick={() => {
                        onSignOut();
                        setCurrentView('menu');
                      }}
                      className="w-full py-2.5 bg-black text-white font-sans font-semibold text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                    >
                      SIGN OUT
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-xs text-neutral-600 font-sans">
                      Sign in to manage your account settings.
                    </p>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenSignIn();
                      }}
                      className="w-full py-3 bg-black hover:bg-neutral-800 text-white font-sans font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
                    >
                      SIGN IN / SIGN UP
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Main Account Menu (Screenshot 7) */
              <div className="space-y-4">
                
                {/* MOTIVE Pass Loyalty Program Card (Screenshot 7) */}
                <div
                  onClick={() => {
                    onClose();
                    onOpenSignIn();
                  }}
                  className="p-3.5 border border-neutral-300 rounded-lg flex items-center justify-between cursor-pointer hover:border-neutral-400 hover:shadow-xs transition-all"
                >
                  <div className="flex items-center gap-3">
                    {/* Small Circular Motive Pass Badge */}
                    <div className="w-11 h-11 rounded-full border border-neutral-900 flex flex-col items-center justify-center p-1 relative shrink-0">
                      <span className="text-[6px] font-mono font-bold uppercase tracking-wider text-neutral-900">MOTIVE</span>
                      <span className="font-bold text-[10px] leading-tight text-neutral-950 font-display italic">M</span>
                      <span className="text-[6px] font-mono font-bold uppercase tracking-wider text-neutral-900">PASS</span>
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs text-neutral-950 leading-tight">
                        MOTIVE Pass
                      </h4>
                      <p className="text-[11px] text-neutral-600 font-sans leading-tight mt-0.5">
                        Loyalty Program
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-500" />
                </div>

                {/* Menu List Items (Screenshot 7) */}
                <div className="space-y-1 pt-2 border-t border-neutral-100">
                  
                  {/* Sign In / Sign Up */}
                  <button
                    onClick={() => {
                      if (user) {
                        onSignOut();
                      } else {
                        onClose();
                        onOpenSignIn();
                      }
                    }}
                    className="w-full py-3 px-2 flex items-center gap-3 text-xs font-medium text-neutral-800 hover:text-black hover:bg-neutral-50 rounded-sm transition-colors text-left"
                  >
                    <User className="w-4 h-4 text-neutral-700" />
                    <span>{user ? `Sign Out (${user.email.split('@')[0]})` : 'Sign In / Sign Up'}</span>
                  </button>

                  {/* Saved Products */}
                  <button
                    onClick={() => {
                      onViewSaved();
                      onClose();
                    }}
                    className="w-full py-3 px-2 flex items-center justify-between text-xs font-medium text-neutral-800 hover:text-black hover:bg-neutral-50 rounded-sm transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Heart className="w-4 h-4 text-neutral-700" />
                      <span>Saved Products</span>
                    </div>
                    {savedCount > 0 && (
                      <span className="text-xs font-mono font-bold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded-full">
                        {savedCount}
                      </span>
                    )}
                  </button>

                  {/* Account Settings */}
                  <button
                    onClick={() => setCurrentView('settings')}
                    className="w-full py-3 px-2 flex items-center gap-3 text-xs font-medium text-neutral-800 hover:text-black hover:bg-neutral-50 rounded-sm transition-colors text-left"
                  >
                    <Settings className="w-4 h-4 text-neutral-700" />
                    <span>Account Settings</span>
                  </button>

                </div>

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};
