import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { ArtworkCard } from '../components/ArtworkCard';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Wallet, Heart, History, TrendingUp, Settings, Sparkles, CheckCircle2, DollarSign, Layers } from 'lucide-react';
import { ETH_TO_USD_RATE } from '../data/nfts';

export const DashboardView: React.FC = () => {
  const { wallet, nfts, favorites, transactions, setOpenWalletModal } = useWallet();
  const [activeTab, setActiveTab] = useState<'owned' | 'listed' | 'favorites' | 'history' | 'analytics'>('owned');

  const favoritedNfts = nfts.filter(item => favorites.includes(item.id));
  const ownedNfts = nfts.slice(0, 2); // mock owned items
  const listedNfts = nfts.filter(item => item.artistName.includes('Vance') || item.artistName.includes('You'));

  // Sales Analytics Mock Data for Gold Recharts Chart
  const salesData = [
    { month: 'Jan', revenueEth: 4.2 },
    { month: 'Feb', revenueEth: 8.5 },
    { month: 'Mar', revenueEth: 6.1 },
    { month: 'Apr', revenueEth: 14.8 },
    { month: 'May', revenueEth: 11.2 },
    { month: 'Jun', revenueEth: 22.4 },
    { month: 'Jul', revenueEth: 19.8 }
  ];

  if (!wallet.isConnected) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]">
          <Wallet className="h-8 w-8" />
        </div>
        <div>
          <h2 className="font-display font-bold text-3xl gold-gradient-text">Collector Vault Locked</h2>
          <p className="text-xs text-stone-400 mt-2">
            Connect your Web3 wallet to access your owned digital art, sales revenue analytics, watchlist, and transaction provenance.
          </p>
        </div>
        <button
          onClick={() => setOpenWalletModal(true)}
          className="rounded-full gold-gradient-bg px-8 py-3.5 text-xs font-bold text-black hover:gold-gradient-bg-hover transition-all"
        >
          Connect Web3 Wallet Now
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Profile Banner Header */}
      <div className="rounded-3xl gold-glass-card p-6 sm:p-8 border border-yellow-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#E5C687] via-[#D4AF37] to-[#B08D57] flex items-center justify-center font-display font-bold text-2xl text-black shadow-lg shadow-yellow-500/10">
            A
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-2xl text-stone-100">Sovereign Collector Vault</h1>
              <CheckCircle2 className="h-5 w-5 text-[#D4AF37]" />
            </div>
            <span className="font-mono text-xs text-stone-400">{wallet.address} ({wallet.network})</span>
          </div>
        </div>

        {/* Balance Card */}
        <div className="bg-stone-900/80 p-4 rounded-2xl border border-stone-800 text-right space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-500 block">Available Balance</span>
          <div className="gold-gradient-text font-display font-bold text-2xl">{wallet.balanceEth.toFixed(2)} ETH</div>
          <span className="text-xs text-stone-400 block">${wallet.balanceUsd.toLocaleString()} USD</span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-stone-800 pb-2 overflow-x-auto no-scrollbar">
        {[
          { key: 'owned', label: `Owned Artworks (${ownedNfts.length})` },
          { key: 'listed', label: `Listed Creations (${listedNfts.length})` },
          { key: 'favorites', label: `Watchlist / Likes (${favoritedNfts.length})` },
          { key: 'history', label: `Transaction Ledger (${transactions.length})` },
          { key: 'analytics', label: 'Sales & Revenue Analytics' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === tab.key
                ? 'gold-gradient-bg text-black shadow-lg shadow-yellow-500/10'
                : 'bg-stone-900/60 text-stone-400 border border-stone-800 hover:border-yellow-500/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'owned' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ownedNfts.map(nft => <ArtworkCard key={nft.id} nft={nft} />)}
        </div>
      )}

      {activeTab === 'listed' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {listedNfts.map(nft => <ArtworkCard key={nft.id} nft={nft} />)}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoritedNfts.map(nft => <ArtworkCard key={nft.id} nft={nft} />)}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 rounded-xl gold-glass-card border border-stone-800 text-xs">
              <div className="flex items-center gap-3">
                <img src={tx.nftImageUrl} alt={tx.nftTitle} className="h-10 w-10 rounded-lg object-cover border border-yellow-500/20" />
                <div>
                  <span className="font-bold text-stone-200 block">{tx.nftTitle}</span>
                  <span className="text-[10px] text-stone-500 font-mono">Tx: {tx.txHash}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="gold-gradient-text font-bold text-sm">{tx.amountEth} ETH</span>
                <span className="text-[10px] text-stone-500 block">{tx.timestamp} • <strong className="text-emerald-400">{tx.status}</strong></span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recharts Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl gold-glass-card p-5 border border-yellow-500/20">
              <span className="text-[10px] uppercase font-bold text-stone-500 block">Total Lifetime Sales</span>
              <span className="gold-gradient-text font-display font-bold text-3xl">87.0 ETH</span>
              <span className="text-xs text-stone-400 block mt-1">${(87.0 * ETH_TO_USD_RATE).toLocaleString()} USD</span>
            </div>
            <div className="rounded-2xl gold-glass-card p-5 border border-yellow-500/20">
              <span className="text-[10px] uppercase font-bold text-stone-500 block">Primary Mint Revenue</span>
              <span className="text-stone-100 font-display font-bold text-3xl">64.5 ETH</span>
              <span className="text-xs text-emerald-400 block mt-1">+18.4% this month</span>
            </div>
            <div className="rounded-2xl gold-glass-card p-5 border border-yellow-500/20">
              <span className="text-[10px] uppercase font-bold text-stone-500 block">Secondary Royalties Collected</span>
              <span className="text-stone-100 font-display font-bold text-3xl">22.5 ETH</span>
              <span className="text-xs text-[#D4AF37] block mt-1">7.5% avg rate</span>
            </div>
          </div>

          {/* Gold Recharts Chart */}
          <div className="rounded-3xl gold-glass-card p-6 border border-yellow-500/20 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-stone-100">Revenue Performance (2026)</h3>
              <span className="text-xs font-mono text-[#D4AF37]">ETH On-Chain Metrics</span>
            </div>

            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="goldGradientChart" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#737373" fontSize={11} tickLine={false} />
                  <YAxis stroke="#737373" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#121212', borderColor: '#D4AF37', borderRadius: '12px', color: '#FFF' }}
                    formatter={(val: any) => [`${val} ETH`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="revenueEth" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#goldGradientChart)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
