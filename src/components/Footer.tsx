import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { ShieldCheck, Sparkles, Send, Github, Twitter, Disc as Discord, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView } = useWallet();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="w-full border-t border-yellow-500/10 bg-[#070707] text-stone-400 pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-stone-800/80">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-br from-[#E5C687] to-[#B08D57] text-black font-display font-bold">
                A
              </div>
              <span className="gold-gradient-text font-display text-xl font-bold tracking-wider">AUREUS</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              The premier Web3 gallery and marketplace for fine digital art, rare 1/1 sculptures, and curated generative masterworks.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-mono">
              <ShieldCheck className="h-4 w-4" />
              <span>Smart Contracts Audited by CertiK</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-xs text-stone-200 uppercase tracking-widest">Marketplace</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveView('marketplace')} className="hover:text-[#D4AF37] transition-colors">
                  All Masterpieces
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('collections')} className="hover:text-[#D4AF37] transition-colors">
                  Curated Collections
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('create')} className="hover:text-[#D4AF37] transition-colors">
                  Mint / List Artwork
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('dashboard')} className="hover:text-[#D4AF37] transition-colors">
                  Collector Vault
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-xs text-stone-200 uppercase tracking-widest">Fine Art Genres</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="hover:text-[#D4AF37] cursor-pointer">3D Obsidian Sculptures</span></li>
              <li><span className="hover:text-[#D4AF37] cursor-pointer">Generative Gold Shaders</span></li>
              <li><span className="hover:text-[#D4AF37] cursor-pointer">Cybernetic Imperium</span></li>
              <li><span className="hover:text-[#D4AF37] cursor-pointer">Monolithic Architecture</span></li>
            </ul>
          </div>

          {/* Drop Newsletter */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-xs text-stone-200 uppercase tracking-widest">Exclusive Drop Radar</h4>
            <p className="text-xs text-stone-400">Receive private invitation codes for limited 1/1 drops and high-tier auctions.</p>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-xl bg-amber-950/40 p-2.5 border border-amber-500/30 text-xs text-amber-300">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>You are on the AUREUS Private Radar.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vance@sovereign.art"
                  required
                  className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 px-3 py-2 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl gold-gradient-bg p-2 text-black hover:gold-gradient-bg-hover transition-colors shrink-0"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Credits & Web3 Gas Ticker */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 AUREUS Digital Sovereign Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6 font-mono text-[11px]">
            <span>ETH Gas: <strong className="text-stone-300">12 Gwei</strong></span>
            <span>ETH/USD: <strong className="text-[#D4AF37]">$3,250.00</strong></span>
            <span>Network: <strong className="text-emerald-400">Ethereum Mainnet</strong></span>
          </div>
        </div>

      </div>
    </footer>
  );
};
