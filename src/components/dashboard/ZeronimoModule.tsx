/**
 * Zeronimo Product Expertise Module
 * 
 * Showcases the truth about Zeronimo wines
 */

'use client';

import { ZeronimoProduct } from '@/lib/data/dashboard-data';

interface ZeronimoModuleProps {
  products: ZeronimoProduct[];
}

const rarityColors = {
  common: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  limited: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  rare: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

const rarityLabels = {
  common: 'Available',
  limited: 'Limited Release',
  rare: 'Ultra Rare',
};

export function ZeronimoModule({ products }: ZeronimoModuleProps) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-xl">
            🍷
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Zeronimo</h3>
            <p className="text-xs text-slate-400">Product Expertise</p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
          🇦🇹 Austria
        </div>
      </div>

      {/* Winery Info */}
      <div className="bg-purple-900/20 rounded-xl p-4 border border-purple-500/20 mb-6">
        <p className="text-sm text-purple-200">
          <span className="font-semibold">Heribert Bayer Winery</span> — 
          Crafting exceptional non-alcoholic wines with centuries of Austrian winemaking tradition
        </p>
      </div>

      {/* Products */}
      <div className="space-y-4">
        {products.map((product) => (
          <div 
            key={product.id}
            className="group bg-slate-800/50 hover:bg-slate-800 rounded-xl p-4 border border-slate-700/30 hover:border-purple-500/30 transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-white">{product.name}</h4>
                  <span className={`px-2 py-0.5 rounded-md text-xs border ${rarityColors[product.rarity]}`}>
                    {rarityLabels[product.rarity]}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-2">{product.description}</p>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-slate-500">{product.winery}</span>
                  <span className="text-amber-400 font-semibold">⭐ {product.rating} pts</span>
                  <span className="text-emerald-400 font-semibold">${product.price}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Key Truth Points */}
      <div className="mt-6 pt-4 border-t border-slate-700/30">
        <h4 className="text-sm font-semibold text-slate-300 mb-3">Core Truth Points</h4>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-purple-400">✓</span> Austrian Origin
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-purple-400">✓</span> Heribert Bayer Winery
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-purple-400">✓</span> Leonis: 98-Point Rating
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-purple-400">✓</span> Century: 100 Bottles/Vintage
          </div>
        </div>
      </div>
    </div>
  );
}
