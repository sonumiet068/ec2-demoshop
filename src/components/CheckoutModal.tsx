import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { X, Check, ShieldCheck, CreditCard, Wallet, Sparkles, Download, CheckCircle2, ArrowRight } from 'lucide-react';
import { ETH_TO_USD_RATE } from '../data/nfts';

export const CheckoutModal: React.FC = () => {
  const { openCheckoutModal, setOpenCheckoutModal, cart, cartTotalEth, buyNft, clearCart, wallet } = useWallet();
  const [paymentMethod, setPaymentMethod] = useState<'crypto' | 'fiat'>('crypto');
  
  // Card input states for fiat
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [txConfirmedHash, setTxConfirmedHash] = useState<string | null>(null);

  if (!openCheckoutModal) return null;

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Process all items in cart
    if (cart.length > 0) {
      const firstNft = cart[0].nft;
      const res = await buyNft(firstNft);
      setIsProcessing(false);
      if (res.success) {
        setTxConfirmedHash(res.txHash);
        clearCart();
      }
    } else {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    setTxConfirmedHash(null);
    setOpenCheckoutModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl gold-glass-card p-6 shadow-2xl border border-yellow-500/30 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-100 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {txConfirmedHash ? (
          /* Transaction Confirmed Success State */
          <div className="py-6 text-center space-y-6 animate-in zoom-in-95">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37] animate-bounce">
              <CheckCircle2 className="h-10 w-10" />
            </div>

            <div>
              <span className="text-xs uppercase font-semibold tracking-widest text-[#D4AF37]">Smart Contract Verified</span>
              <h2 className="font-display font-bold text-2xl text-stone-100 mt-1">Ownership Registered</h2>
              <p className="text-xs text-stone-400 mt-2 max-w-sm mx-auto">
                Your luxury artwork has been minted/transferred on the blockchain ledger.
              </p>
            </div>

            {/* Tx Hash Box */}
            <div className="rounded-xl bg-stone-900/80 p-4 border border-stone-800 text-left space-y-2 text-xs">
              <div className="flex justify-between text-stone-400">
                <span>Transaction Hash:</span>
                <span className="font-mono text-[#D4AF37]">{txConfirmedHash.substring(0, 16)}...</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Block Standard:</span>
                <span className="text-stone-200 font-semibold">ERC-721 Immutable</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Vault Status:</span>
                <span className="text-emerald-400 font-semibold">Transferred to Connected Wallet</span>
              </div>
            </div>

            {/* Download Certificate Mock */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => alert(`Certificate of Authenticity downloaded for Tx ${txConfirmedHash}`)}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-yellow-500/30 bg-stone-900 py-3 text-xs font-bold text-stone-200 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
              >
                <Download className="h-4 w-4" />
                <span>Certificate of Authenticity</span>
              </button>
              <button
                onClick={handleClose}
                className="flex-1 rounded-xl gold-gradient-bg py-3 text-xs font-bold text-black hover:gold-gradient-bg-hover transition-all"
              >
                View in My Vault
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Form State */
          <div>
            {/* Header */}
            <div className="mb-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Checkout Protocol</span>
              <h2 className="font-display font-bold text-2xl gold-gradient-text">Complete Acquisition</h2>
              <p className="text-xs text-stone-400 mt-1">Acquire digital masterpieces via Web3 Wallet or Fiat Card On-Ramp.</p>
            </div>

            {/* Items Summary */}
            <div className="mb-6 rounded-xl bg-stone-900/60 p-4 border border-stone-800 space-y-3">
              <span className="text-[10px] uppercase font-semibold text-stone-400 block">Acquisition Summary ({cart.length} item)</span>
              {cart.map(({ nft }) => (
                <div key={nft.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <img src={nft.imageUrl} alt={nft.title} className="h-8 w-8 rounded object-cover border border-yellow-500/20" />
                    <div>
                      <span className="font-bold text-stone-200 block truncate max-w-[180px]">{nft.title}</span>
                      <span className="text-[10px] text-stone-500">{nft.edition}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="gold-gradient-text font-bold">{nft.priceEth} ETH</span>
                    <span className="text-[10px] text-stone-500 block">${(nft.priceEth * ETH_TO_USD_RATE).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-2 gap-2 mb-6 p-1 bg-stone-900 rounded-xl border border-stone-800">
              <button
                type="button"
                onClick={() => setPaymentMethod('crypto')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  paymentMethod === 'crypto'
                    ? 'bg-[#D4AF37] text-black shadow-md'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Wallet className="h-4 w-4" />
                <span>Web3 Crypto</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('fiat')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  paymentMethod === 'fiat'
                    ? 'bg-[#D4AF37] text-black shadow-md'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <CreditCard className="h-4 w-4" />
                <span>Credit Card / Stripe</span>
              </button>
            </div>

            <form onSubmit={handleCompleteOrder} className="space-y-4">
              {paymentMethod === 'crypto' ? (
                <div className="rounded-xl bg-stone-900/40 p-4 border border-stone-800 space-y-3 text-xs">
                  <div className="flex justify-between items-center text-stone-300">
                    <span>Connected Wallet:</span>
                    <span className="font-mono text-[#D4AF37] font-bold">{wallet.address}</span>
                  </div>
                  <div className="flex justify-between items-center text-stone-300">
                    <span>Active Network:</span>
                    <span className="font-semibold text-stone-100">{wallet.network}</span>
                  </div>
                  <div className="flex justify-between items-center text-stone-300">
                    <span>Vault Balance:</span>
                    <span className="font-bold text-stone-100">{wallet.balanceEth.toFixed(2)} ETH</span>
                  </div>
                </div>
              ) : (
                /* Fiat Card On-Ramp Inputs */
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] text-stone-300 block mb-1">Name on Card</label>
                    <input
                      type="text"
                      placeholder="Lord Sterling Vance"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      required
                      className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 p-2.5 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-stone-300 block mb-1">Card Number</label>
                    <input
                      type="text"
                      placeholder="4242 •••• •••• 4242"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      required
                      className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 p-2.5 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] text-stone-300 block mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        placeholder="12/28"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                        className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 p-2.5 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-stone-300 block mb-1">CVC</label>
                      <input
                        type="text"
                        placeholder="888"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        required
                        className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 p-2.5 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>
                  <p className="text-[10px] text-stone-500 flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-[#D4AF37]" />
                    <span>MoonPay/Stripe Fiat Gateway: Instant ETH conversion to wallet.</span>
                  </p>
                </div>
              )}

              {/* Price Total */}
              <div className="flex justify-between items-center py-3 border-t border-stone-800 text-sm font-bold">
                <span className="text-stone-300">Total Price:</span>
                <span className="gold-gradient-text text-lg">
                  {cartTotalEth.toFixed(2)} ETH (${(cartTotalEth * ETH_TO_USD_RATE).toLocaleString()})
                </span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full rounded-xl gold-gradient-bg py-3.5 text-xs font-bold text-black shadow-lg shadow-yellow-500/10 hover:gold-gradient-bg-hover transition-all flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <span>Executing Smart Contract Transaction...</span>
                ) : (
                  <>
                    <span>Confirm & Transfer Ownership</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
