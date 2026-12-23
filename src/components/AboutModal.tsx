import React from 'react';
import { X, ShieldCheck, Compass, Wind, Layers, ArrowRight } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPass: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, onOpenPass }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-white border border-neutral-200 shadow-2xl rounded-sm p-6 sm:p-10 z-10 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-sm border border-neutral-200 bg-white hover:bg-neutral-100 flex items-center justify-center text-neutral-800"
          aria-label="Close about dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 bg-neutral-950 text-white rounded-xs flex items-center justify-center font-display font-black text-sm">
            [M]
          </div>
          <div>
            <h2 className="font-display font-black text-xl text-neutral-950 uppercase tracking-widest leading-none">
              MOTIVE
            </h2>
            <p className="text-xs font-mono text-neutral-500 uppercase tracking-wider mt-0.5">
              Find what moves you.
            </p>
          </div>
        </div>

        <div className="space-y-6 text-sm text-neutral-700 leading-relaxed">
          <div className="border-l-2 border-neutral-950 pl-4 py-1 italic font-display text-base text-neutral-900 font-medium">
            "Movement is not an afterthought of gear. Gear is the silent conduit of human velocity."
          </div>

          <p>
            Founded on the conviction that contemporary athletic wear has grown too cluttered with synthetic logos and disposable trends, MOTIVE engineers technical apparel at the nexus of high-performance biomaterials and architectural minimalism.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-neutral-100">
            <div className="p-4 bg-neutral-50 rounded-xs border border-neutral-200/80">
              <Layers className="w-5 h-5 text-neutral-900 mb-2" />
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-neutral-950 mb-1">
                Zero Stock Stockpile
              </h4>
              <p className="text-xs text-neutral-500 leading-normal">
                Rotational seasonal drops engineered strictly to demand, eradicating overproduction.
              </p>
            </div>

            <div className="p-4 bg-neutral-50 rounded-xs border border-neutral-200/80">
              <Wind className="w-5 h-5 text-neutral-900 mb-2" />
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-neutral-950 mb-1">
                Bio-Polymer 3L
              </h4>
              <p className="text-xs text-neutral-500 leading-normal">
                Proprietary fluorocarbon-free waterproof membranes offering 20k breathability.
              </p>
            </div>

            <div className="p-4 bg-neutral-50 rounded-xs border border-neutral-200/80">
              <Compass className="w-5 h-5 text-neutral-900 mb-2" />
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-neutral-950 mb-1">
                Field-Tested
              </h4>
              <p className="text-xs text-neutral-500 leading-normal">
                Over 1,200 hours of mountain and urban movement telemetry per garment release.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
            <span className="text-xs font-mono text-neutral-500">EXPERIENCE THE PASS PRIVILEGE</span>
            <button
              onClick={() => {
                onClose();
                onOpenPass();
              }}
              className="px-4 py-2 bg-neutral-950 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-neutral-800 flex items-center gap-2"
            >
              <span>Join Motive Pass</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
