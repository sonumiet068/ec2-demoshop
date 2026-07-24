import React from 'react';
import { useWallet } from '../context/WalletContext';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { ETH_TO_USD_RATE } from '../data/nfts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onProceedCheckout }) => {
  const { cart, removeFromCart, clearCart, cartTotalEth, wallet, setOpenWalletModal } = useWallet();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-in fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md gold-glass-card border-l border-yellow-500/20 p-6 flex flex-col justify-between shadow-2xl">
          
          {/* Header */}
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-stone-800">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#D4AF37]" />
                <h2 className="font-display font-bold text-lg gold-gradient-text">Vault Acquisition Cart</h2>
                <span className="rounded-full bg-stone-800 px-2 py-0.5 text-xs text-stone-300">
                  {cart.length}
                </span>
              </div>
              <button onClick={onClose} className="text-stone-400 hover:text-stone-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="mt-6 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-stone-500">
                  <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-40 text-[#D4AF37]" />
                  <p className="text-sm font-medium">Your Vault acquisition cart is empty.</p>
                  <p className="text-xs text-stone-600 mt-1">Explore the gallery to discover rare 1/1 artworks.</p>
                </div>
              ) : (
                cart.map(({ nft }) => (
                  <div
                    key={nft.id}
                    className="flex items-center gap-3 rounded-xl bg-stone-900/60 p-3 border border-stone-800/80 hover:border-yellow-500/30 transition-all"
                  >
                    <img
                      src={nft.imageUrl}
                      alt={nft.title}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 rounded-lg object-cover border border-yellow-500/20"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-bold text-xs text-stone-100 truncate">{nft.title}</h4>
                      <p className="text-[10px] text-stone-400">by {nft.artistName}</p>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="gold-gradient-text font-bold text-sm">{nft.priceEth} ETH</span>
                        <span className="text-[10px] text-stone-500">(${(nft.priceEth * ETH_TO_USD_RATE).toLocaleString()})</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(nft.id)}
                      className="text-stone-500 hover:text-red-400 p-1 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Footer & Summary */}
          {cart.length > 0 && (
            <div className="pt-4 border-t border-stone-800 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-200">{cartTotalEth.toFixed(2)} ETH</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Est. Network Gas</span>
                  <span className="text-stone-300 font-mono">0.005 ETH</span>
                </div>
                <div className="flex justify-between border-t border-stone-800 pt-2 text-sm font-bold">
                  <span className="text-stone-200">Total (USD)</span>
                  <span className="gold-gradient-text text-base">
                    ${(cartTotalEth * ETH_TO_USD_RATE).toLocaleString()}
                  </span>
                </div>
              </div>

              {!wallet.isConnected ? (
                <button
                  onClick={() => {
                    onClose();
                    setOpenWalletModal(true);
                  }}
                  className="w-full rounded-xl border border-yellow-500/40 bg-stone-900 py-3 text-xs font-bold text-[#D4AF37] hover:border-[#D4AF37] transition-all"
                >
                  Connect Wallet to Checkout
                </button>
              ) : (
                <button
                  onClick={() => {
                    onClose();
                    onProceedCheckout();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl gold-gradient-bg py-3.5 text-xs font-bold text-black shadow-lg shadow-yellow-500/10 hover:gold-gradient-bg-hover transition-all"
                >
                  <span>Proceed to Smart Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-stone-500">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Verified ERC-721 / SPL Smart Contract Execution</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
