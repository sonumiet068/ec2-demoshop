import React from 'react';
import { MOCK_LIVE_TICKER_EVENTS } from '../data/nfts';
import { Sparkles, TrendingUp, Zap } from 'lucide-react';

export const LiveActivityTicker: React.FC = () => {
  return (
    <div className="w-full border-y border-yellow-500/10 bg-black/60 py-2.5 overflow-hidden backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 flex items-center gap-4 text-xs">
        
        <div className="flex items-center gap-2 shrink-0 pr-4 border-r border-stone-800">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
          </span>
          <span className="gold-gradient-text font-bold uppercase tracking-widest text-[10px]">Live Ticker</span>
        </div>

        <div className="flex items-center gap-8 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap">
          {MOCK_LIVE_TICKER_EVENTS.map((event) => (
            <div key={event.id} className="flex items-center gap-2 text-stone-300 shrink-0">
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                event.type === 'Bid' ? 'bg-amber-950/60 text-amber-400 border border-amber-500/20' :
                event.type === 'Sale' ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/20' :
                'bg-purple-950/60 text-purple-400 border border-purple-500/20'
              }`}>
                {event.type}
              </span>
              <span className="text-stone-100 font-medium">{event.nftTitle}</span>
              <span className="gold-gradient-text font-bold">{event.amountEth} ETH</span>
              <span className="text-stone-500 text-[10px]">by {event.user}</span>
              <span className="text-stone-600 text-[10px]">({event.timeAgo})</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
