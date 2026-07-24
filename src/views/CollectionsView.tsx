import React from 'react';
import { useWallet } from '../context/WalletContext';
import { COLLECTIONS } from '../data/nfts';
import { CheckCircle2, Layers, Sparkles, Flame, Clock } from 'lucide-react';

export const CollectionsView: React.FC = () => {
  const { setActiveView, setSelectedNftId } = useWallet();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-800">
        <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Vault Series</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl gold-gradient-text mt-1">Sovereign Collections</h1>
        <p className="text-xs sm:text-sm text-stone-400 mt-2 max-w-xl">
          Curated thematic bodies of work released in limited edition runs by top Web3 fine digital artists.
        </p>
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {COLLECTIONS.map((col) => (
          <div
            key={col.id}
            className="group rounded-3xl gold-glass-card overflow-hidden border border-yellow-500/20 hover:border-[#D4AF37] transition-all cursor-pointer flex flex-col"
            onClick={() => setActiveView('marketplace')}
          >
            {/* Banner & Cover */}
            <div className="relative h-48 w-full overflow-hidden bg-stone-900">
              <img src={col.bannerImage} alt={col.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <img
                src={col.coverImage}
                alt={col.name}
                className="absolute bottom-4 left-6 h-20 w-20 rounded-2xl object-cover border-2 border-[#D4AF37] shadow-xl"
              />

              <div className="absolute top-4 right-4 rounded-full bg-black/80 backdrop-blur-md px-3 py-1 text-xs font-bold text-amber-400 border border-yellow-500/30">
                {col.blockchain}
              </div>
            </div>

            {/* Info */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-2xl text-stone-100 group-hover:text-[#D4AF37] transition-colors">{col.name}</h3>
                  {col.verified && <CheckCircle2 className="h-5 w-5 text-[#D4AF37]" />}
                </div>
                <p className="text-xs text-stone-400 mt-1 leading-relaxed">{col.description}</p>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-stone-800 text-xs">
                <div>
                  <span className="text-[10px] text-stone-500 uppercase block">Floor Price</span>
                  <span className="gold-gradient-text font-bold text-base">{col.floorPriceEth} ETH</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 uppercase block">Total Volume</span>
                  <span className="text-stone-200 font-bold text-base">{col.volumeTradedEth} ETH</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 uppercase block">Items / Owners</span>
                  <span className="text-stone-200 font-bold text-base">{col.itemCount} / {col.ownersCount}</span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
