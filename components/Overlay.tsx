import React from 'react';
import { AppState } from '../types';

interface OverlayProps {
  currentState: AppState;
  onToggle: (newState: AppState) => void;
}

export const Overlay: React.FC<OverlayProps> = ({ currentState, onToggle }) => {
  const isTree = currentState === AppState.TREE_SHAPE;

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 md:p-12 z-10">
      {/* Header */}
      <header className="flex flex-col items-start space-y-2">
        <h1 className="text-4xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 drop-shadow-lg tracking-wider uppercase">
          Noël Deluxe
        </h1>
        <div className="h-0.5 w-24 bg-yellow-500 opacity-80" />
        <p className="text-emerald-100/60 font-light tracking-widest text-sm md:text-base max-w-md">
          INTERACTIVE LUXURY EXPERIENCE
        </p>
      </header>

      {/* Footer / Controls */}
      <footer className="flex flex-col items-center justify-end pb-8">
        <div className="pointer-events-auto backdrop-blur-md bg-black/30 border border-yellow-500/30 rounded-full p-2 flex items-center space-x-4 shadow-[0_0_30px_rgba(255,215,0,0.1)] transition-all hover:border-yellow-500/60 hover:shadow-[0_0_40px_rgba(255,215,0,0.2)]">
            <button
              onClick={() => onToggle(isTree ? AppState.SCATTERED : AppState.TREE_SHAPE)}
              className="relative group overflow-hidden rounded-full px-8 py-3 transition-all duration-500"
            >
              <div className={`absolute inset-0 transition-opacity duration-500 ${isTree ? 'bg-gradient-to-r from-emerald-900 to-emerald-800' : 'bg-gradient-to-r from-yellow-700 to-yellow-600'}`} />
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity" />
              
              <span className="relative z-10 font-medium tracking-widest text-yellow-100 text-sm md:text-base flex items-center gap-2">
                 {isTree ? 'SCATTER PARTICLES' : 'ASSEMBLE TREE'}
              </span>
            </button>
        </div>
        
        <div className="mt-4 text-center">
             <span className="text-xs text-yellow-500/40 uppercase tracking-[0.2em]">
                {isTree ? 'Sequence: Formation' : 'Sequence: Awaiting Order'}
             </span>
        </div>
      </footer>
    </div>
  );
};
