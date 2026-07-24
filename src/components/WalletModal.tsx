import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { X, Wallet, ShieldCheck, Mail, ArrowRight, Sparkles } from 'lucide-react';

export const WalletModal: React.FC = () => {
  const { openWalletModal, setOpenWalletModal, connectWallet } = useWallet();
  const [emailInput, setEmailInput] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);

  if (!openWalletModal) return null;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setIsEmailSent(true);
      setTimeout(() => {
        connectWallet('metamask');
        setIsEmailSent(false);
      }, 1200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl gold-glass-card p-6 shadow-2xl border border-yellow-500/30">
        
        {/* Close Button */}
        <button
          onClick={() => setOpenWalletModal(false)}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-100 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E5C687] to-[#B08D57] text-black shadow-lg shadow-yellow-500/10">
            <Wallet className="h-6 w-6" />
          </div>
          <h2 className="font-display font-bold text-2xl gold-gradient-text">Connect Your Vault</h2>
          <p className="text-xs text-stone-400 mt-1">Connect your Web3 wallet or enter email to access luxury digital gallery features.</p>
        </div>

        {/* Wallet Options */}
        <div className="space-y-3">
          <button
            onClick={() => connectWallet('metamask')}
            className="group flex w-full items-center justify-between rounded-xl border border-yellow-500/20 bg-stone-900/80 p-3.5 text-stone-200 hover:border-[#D4AF37] hover:bg-stone-800/80 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm group-hover:text-[#D4AF37] transition-colors">MetaMask</div>
                <div className="text-[10px] text-stone-400">Ethereum & EVM Chains</div>
              </div>
            </div>
            <span className="text-xs text-[#D4AF37] font-medium">Popular</span>
          </button>

          <button
            onClick={() => connectWallet('phantom')}
            className="group flex w-full items-center justify-between rounded-xl border border-yellow-500/20 bg-stone-900/80 p-3.5 text-stone-200 hover:border-[#D4AF37] hover:bg-stone-800/80 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                <Wallet className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm group-hover:text-[#D4AF37] transition-colors">Phantom Wallet</div>
                <div className="text-[10px] text-stone-400">Solana & Multi-Chain</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => connectWallet('coinbase')}
            className="group flex w-full items-center justify-between rounded-xl border border-yellow-500/20 bg-stone-900/80 p-3.5 text-stone-200 hover:border-[#D4AF37] hover:bg-stone-800/80 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm group-hover:text-[#D4AF37] transition-colors">Coinbase Wallet</div>
                <div className="text-[10px] text-stone-400">Self-custody Web3 Vault</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => connectWallet('walletconnect')}
            className="group flex w-full items-center justify-between rounded-xl border border-yellow-500/20 bg-stone-900/80 p-3.5 text-stone-200 hover:border-[#D4AF37] hover:bg-stone-800/80 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                <Wallet className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm group-hover:text-[#D4AF37] transition-colors">WalletConnect</div>
                <div className="text-[10px] text-stone-400">Scan with 300+ mobile wallets</div>
              </div>
            </div>
          </button>
        </div>

        {/* Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-stone-800"></div>
          </div>
          <span className="relative bg-[#121212] px-3 text-[10px] font-semibold uppercase tracking-widest text-stone-500">
            Or Web3 Social Login
          </span>
        </div>

        {/* Email Social Login Fallback */}
        <form onSubmit={handleEmailSubmit} className="space-y-3">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="collector@aureus.art"
              required
              className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-2.5 pl-9 pr-4 text-xs text-stone-100 placeholder-stone-500 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isEmailSent}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-yellow-500/40 bg-stone-900 px-4 py-2.5 text-xs font-bold text-stone-200 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
          >
            {isEmailSent ? (
              <span>Connecting Magic Link...</span>
            ) : (
              <>
                <span>Continue with Email</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </form>

        <p className="mt-4 text-center text-[10px] text-stone-500">
          By connecting, you agree to AUREUS Sovereign Terms of Service and Privacy Policy.
        </p>

      </div>
    </div>
  );
};
