import React, { useState } from 'react';
import { X, Tag, Check } from 'lucide-react';
import { MotiveUser } from '../types';

interface MotivePassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: (user: MotiveUser) => void;
}

export const MotivePassModal: React.FC<MotivePassModalProps> = ({
  isOpen,
  onClose,
  onSignIn,
}) => {
  // Blank Email * input (zero pre-filled owner email per specification)
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      const newUser: MotiveUser = {
        email: email.trim(),
        isMember: true,
        memberId: `MP-${Math.floor(100000 + Math.random() * 900000)}`,
        passTier: 'ALL ACCESS',
        discountPercent: 15,
        joinedDate: new Date().toLocaleDateString(),
      };

      setTimeout(() => {
        onSignIn(newUser);
        setIsSuccess(false);
        onClose();
      }, 900);
    }, 600);
  };

  const handleGoogleSignIn = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      const googleUser: MotiveUser = {
        email: 'user@gmail.com',
        isMember: true,
        memberId: 'MP-924110',
        passTier: 'ALL ACCESS',
        discountPercent: 15,
        joinedDate: new Date().toLocaleDateString(),
      };
      setTimeout(() => {
        onSignIn(googleUser);
        setIsSuccess(false);
        onClose();
      }, 800);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      
      {/* Background backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card (Exact match to Screenshot 8) */}
      <div className="relative w-full max-w-[480px] bg-white border border-neutral-300 shadow-2xl rounded-sm p-8 sm:p-10 z-10 overflow-hidden">
        
        {/* Square X Close Button in Top Right */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-sm border border-neutral-300 bg-white hover:bg-neutral-100 text-neutral-800 flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4 text-neutral-700 stroke-[2]" />
        </button>

        {/* Circular MOTIVE / PASS curved-text badge with [M] in the center (Exact match to Screenshot 8) */}
        <div className="flex flex-col items-center justify-center pt-2 mb-6">
          <div className="w-24 h-24 relative flex items-center justify-center">
            {/* SVG Circular Badge with Top curved 'MOTIVE', Center [M], Bottom curved 'PASS' */}
            <svg viewBox="0 0 100 100" className="w-full h-full select-none">
              <defs>
                {/* Top semicircle path for MOTIVE */}
                <path
                  id="textPathTop"
                  d="M 18,50 A 32,32 0 0,1 82,50"
                  fill="none"
                />
                {/* Bottom semicircle path for PASS */}
                <path
                  id="textPathBottom"
                  d="M 22,50 A 28,28 0 0,0 78,50"
                  fill="none"
                />
              </defs>

              {/* Outer Circular Ring */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#18181b"
                strokeWidth="1.5"
              />

              {/* Top Curved Text: MOTIVE */}
              <text className="text-[8px] font-mono font-bold tracking-[0.25em] fill-neutral-950 uppercase">
                <textPath href="#textPathTop" startOffset="50%" textAnchor="middle">
                  MOTIVE
                </textPath>
              </text>

              {/* Bottom Curved Text: PASS */}
              <text className="text-[8px] font-mono font-bold tracking-[0.25em] fill-neutral-950 uppercase">
                <textPath href="#textPathBottom" startOffset="50%" textAnchor="middle">
                  PASS
                </textPath>
              </text>
            </svg>

            {/* Central Solid Black Square with Bold White M */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-xs shadow-xs">
                <span className="font-display font-black text-base italic leading-none">M</span>
              </div>
            </div>
          </div>

          {/* Heading: Sign in or Join for Free */}
          <h2 className="font-sans font-bold text-2xl text-neutral-950 mt-4 text-center tracking-tight">
            Sign in or Join for Free
          </h2>
        </div>

        {/* Soft Gray Perk Box with % Tag Icon (Exact match to Screenshot 8) */}
        <div className="bg-[#f4f4f5] rounded-lg p-4 border border-neutral-200/90 mb-6">
          <div className="flex items-center gap-3.5">
            {/* Outline Tag Icon with % Inside */}
            <div className="shrink-0 text-neutral-900">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
                <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
                <path d="m14 10 3 3" />
                <circle cx="14" cy="11.5" r=".5" fill="currentColor" />
                <circle cx="17" cy="14.5" r=".5" fill="currentColor" />
              </svg>
            </div>
            <p className="text-xs text-neutral-700 leading-snug font-normal">
              Members get early access to limited drops, saved rotation lists, and exclusive member perks.
            </p>
          </div>
        </div>

        {/* Form */}
        {isSuccess ? (
          <div className="py-6 flex flex-col items-center justify-center text-center space-y-2 animate-in fade-in">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h3 className="font-display font-bold text-lg text-neutral-950">Welcome to Motive Pass</h3>
            <p className="text-xs text-neutral-500">
              Your member perks are active.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Clean Email * Input */}
            <div>
              <input
                id="motive-pass-email-input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Email *"
                required
                autoComplete="email"
                className="w-full px-4 py-3 text-sm text-neutral-900 bg-white border border-neutral-300 focus:border-neutral-950 rounded-sm outline-none transition-all placeholder:text-neutral-500 font-sans"
              />
              {error && (
                <p className="mt-1 text-xs text-red-600 font-sans">{error}</p>
              )}
            </div>

            {/* Continue With Email Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-black hover:bg-neutral-800 disabled:bg-neutral-700 text-white font-sans font-semibold text-sm rounded-sm transition-all flex items-center justify-center cursor-pointer shadow-xs active:scale-[0.99]"
            >
              {isSubmitting ? 'Authenticating...' : 'Continue With Email'}
            </button>

            {/* Divider: Or */}
            <div className="flex items-center my-4">
              <div className="flex-1 border-t border-neutral-300" />
              <span className="px-3 text-xs text-neutral-500 font-sans">Or</span>
              <div className="flex-1 border-t border-neutral-300" />
            </div>

            {/* Sign in with Google Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full py-3 bg-white hover:bg-neutral-50 text-neutral-800 font-sans font-medium text-sm border border-neutral-300 rounded-sm transition-colors flex items-center justify-center gap-3 cursor-pointer shadow-2xs"
            >
              {/* Google G Logo */}
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.17 0 9.99 0 12s.45 3.83 1.25 5.42l4.03-3.15Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z"
                />
              </svg>
              <span>Sign in with Google</span>
            </button>

            {/* Footer Terms */}
            <div className="pt-4 border-t border-neutral-200 mt-6 text-center">
              <p className="text-[11px] text-neutral-500 font-sans leading-normal">
                By continuing, you agree to MOTIVE's{' '}
                <a href="#terms" className="underline hover:text-neutral-900">Terms of Use</a>{' '}
                and{' '}
                <a href="#privacy" className="underline hover:text-neutral-900">Privacy Policy</a>.
              </p>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
