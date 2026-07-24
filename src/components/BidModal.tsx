import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { X, Gavel, AlertCircle, CheckCircle, Flame } from 'lucide-react';
import { ETH_TO_USD_RATE } from '../data/nfts';

export const BidModal: React.FC = () => {
  const { openBidModal, setOpenBidModal, targetNftForModal, placeBid, wallet } = useWallet();
  const [bidAmountEth, setBidAmountEth] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!openBidModal || !targetNftForModal) return null;

  const currentHighest = targetNftForModal.highestBidEth || targetNftForModal.priceEth;
  const minBid = Math.round((currentHighest + 0.1) * 100) / 100;

  const handleQuickPreset = (addAmount: number) => {
    setBidAmountEth(Math.round((currentHighest + addAmount) * 100) / 100);
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bidAmountEth < minBid) {
      setErrorMsg(`Bid must be at least ${minBid} ETH`);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const res = placeBid(targetNftForModal.id, bidAmountEth);
      setIsSubmitting(false);
      if (res.success) {
        setOpenBidModal(false);
      } else {
        setErrorMsg(res.message);
      }
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl gold-glass-card p-6 shadow-2xl border border-yellow-500/30">
        
        {/* Close Button */}
        <button
          onClick={() => setOpenBidModal(false)}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-100 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4AF37]/20 text-[#D4AF37]">
            <Gavel className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl gold-gradient-text">Place Reserve Bid</h2>
            <p className="text-xs text-stone-400">Enter your maximum offer for this fine digital work.</p>
          </div>
        </div>

        {/* Target Artwork Preview */}
        <div className="flex items-center gap-4 rounded-xl bg-stone-900/60 p-3 border border-stone-800 mb-6">
          <img
            src={targetNftForModal.imageUrl}
            alt={targetNftForModal.title}
            referrerPolicy="no-referrer"
            className="h-16 w-16 rounded-lg object-cover border border-yellow-500/20"
          />
          <div>
            <span className="text-[10px] uppercase text-[#D4AF37] font-semibold">{targetNftForModal.collectionName}</span>
            <h3 className="font-display font-bold text-sm text-stone-100 line-clamp-1">{targetNftForModal.title}</h3>
            <p className="text-xs text-stone-400">by {targetNftForModal.artistName}</p>
          </div>
        </div>

        {/* Bid Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="rounded-xl bg-stone-900/40 p-3 border border-stone-800">
            <span className="text-[10px] text-stone-500 uppercase font-semibold">Current Highest Bid</span>
            <div className="font-display font-bold text-lg text-stone-100">{currentHighest} ETH</div>
            <span className="text-[10px] text-stone-400">(${(currentHighest * ETH_TO_USD_RATE).toLocaleString()})</span>
          </div>

          <div className="rounded-xl bg-stone-900/40 p-3 border border-stone-800">
            <span className="text-[10px] text-stone-500 uppercase font-semibold">Minimum Required Bid</span>
            <div className="font-display font-bold text-lg text-[#D4AF37]">{minBid} ETH</div>
            <span className="text-[10px] text-stone-400">(${(minBid * ETH_TO_USD_RATE).toLocaleString()})</span>
          </div>
        </div>

        {/* Preset Increment Buttons */}
        <div className="mb-4">
          <label className="text-xs font-medium text-stone-300 block mb-2">Quick Increments</label>
          <div className="flex items-center gap-2">
            {[0.2, 0.5, 1.0, 2.0].map((inc) => (
              <button
                key={inc}
                type="button"
                onClick={() => handleQuickPreset(inc)}
                className="flex-1 rounded-lg border border-yellow-500/20 bg-stone-900/60 py-1.5 text-xs font-semibold text-stone-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
              >
                +{inc} ETH
              </button>
            ))}
          </div>
        </div>

        {/* Bid Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-stone-300 block mb-1">Your Bid Amount (ETH)</label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                min={minBid}
                value={bidAmountEth || ''}
                onChange={(e) => {
                  setBidAmountEth(parseFloat(e.target.value) || 0);
                  setErrorMsg('');
                }}
                placeholder={`e.g. ${minBid}`}
                required
                className="w-full rounded-xl border border-yellow-500/30 bg-stone-900 py-3 pl-4 pr-16 text-base font-bold text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#D4AF37]">
                ETH
              </span>
            </div>
            {bidAmountEth > 0 && (
              <p className="text-[11px] text-stone-400 mt-1">
                Approx. ${(bidAmountEth * ETH_TO_USD_RATE).toLocaleString()} USD
              </p>
            )}
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 rounded-lg bg-red-950/50 p-2.5 border border-red-500/30 text-xs text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Gas & Balance Row */}
          <div className="space-y-1.5 pt-2 text-xs border-t border-stone-800 text-stone-400">
            <div className="flex justify-between">
              <span>Your Vault Balance:</span>
              <span className="font-semibold text-stone-200">{wallet.balanceEth.toFixed(2)} ETH</span>
            </div>
            <div className="flex justify-between">
              <span>Est. Network Gas Fee:</span>
              <span className="text-stone-300 font-mono">0.004 ETH (~$13.00)</span>
            </div>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl gold-gradient-bg py-3.5 text-xs font-bold text-black shadow-lg shadow-yellow-500/10 hover:gold-gradient-bg-hover transition-all"
          >
            {isSubmitting ? 'Confirming Bid on Smart Contract...' : 'Place Bid Now'}
          </button>
        </form>

      </div>
    </div>
  );
};
