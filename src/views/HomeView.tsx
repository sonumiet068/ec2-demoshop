import React, { useState, useEffect } from 'react';
import { useWallet } from '../context/WalletContext';
import { ArtworkCard } from '../components/ArtworkCard';
import { LiveActivityTicker } from '../components/LiveActivityTicker';
import { ARTISTS, COLLECTIONS } from '../data/nfts';
import { ArrowRight, Sparkles, ShieldCheck, Zap, Gavel, Flame, Wallet, Eye, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import { motion } from 'motion/react';

export const HomeView: React.FC = () => {
  const { nfts, setActiveView, setSelectedNftId, setSelectedArtistId, setOpenWalletModal } = useWallet();
  const featuredNfts = nfts.filter(n => n.featured);
  
  // Rotating hero artwork index
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % (featuredNfts.length || 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredNfts.length]);

  const currentHeroNft = featuredNfts[currentHeroIndex] || nfts[0];

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Full-Bleed Hero Section */}
      <section className="relative min-h-[85vh] w-full flex items-center justify-center overflow-hidden border-b border-yellow-500/10 bg-[#0A0A0A]">
        
        {/* Ambient Gold Glow & Radial Gradients */}
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-yellow-600/10 blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-amber-500/10 blur-[160px] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-stone-900/80 px-3.5 py-1.5 text-xs text-stone-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37] animate-spin" />
              <span className="gold-gradient-text font-bold uppercase tracking-widest text-[11px]">Sovereign Web3 Gallery</span>
              <span className="text-stone-600">|</span>
              <span className="text-stone-400">Curated 1/1 Masterpieces</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-stone-100 leading-[1.05]">
              Where Fine Digital Art Meets <span className="gold-gradient-text">Molten Gold</span>.
            </h1>

            <p className="text-stone-400 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              AUREUS is an elite Web3 marketplace for museum-grade 3D sculptures, generative shaders, and rare 1/1 digital works. Verified provenance and smart contract execution.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-explore-btn"
                onClick={() => setActiveView('marketplace')}
                className="flex items-center gap-2 rounded-full gold-gradient-bg px-7 py-3.5 text-xs font-bold text-black shadow-xl shadow-yellow-500/10 hover:gold-gradient-bg-hover transition-all group"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-mint-btn"
                onClick={() => setActiveView('create')}
                className="flex items-center gap-2 rounded-full border border-yellow-500/30 bg-stone-900/90 px-7 py-3.5 text-xs font-bold text-stone-200 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
              >
                <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                <span>Mint / List Artwork</span>
              </button>
            </div>

            {/* Social Proof Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-stone-800/80">
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl text-stone-100">14,280+</span>
                <span className="block text-[11px] uppercase tracking-wider text-stone-400 mt-0.5">ETH Volume Traded</span>
              </div>
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl text-stone-100">120+</span>
                <span className="block text-[11px] uppercase tracking-wider text-stone-400 mt-0.5">Verified Master Artists</span>
              </div>
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl text-stone-100">0.0%</span>
                <span className="block text-[11px] uppercase tracking-wider text-stone-400 mt-0.5">Counterfeit Rate (IPFS)</span>
              </div>
            </div>

          </div>

          {/* Right Rotating Artwork Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {currentHeroNft && (
              <div
                onClick={() => {
                  setSelectedNftId(currentHeroNft.id);
                  setActiveView('nft-detail');
                }}
                className="group relative w-full max-w-md overflow-hidden rounded-3xl gold-glass-card p-3 cursor-pointer shadow-2xl transition-all duration-500 hover:scale-[1.02]"
              >
                {/* Image */}
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-stone-900">
                  <img
                    src={currentHeroNft.imageUrl}
                    alt={currentHeroNft.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4 rounded-full bg-black/80 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#D4AF37] border border-yellow-500/30">
                    Featured Drop #{currentHeroIndex + 1}
                  </div>
                </div>

                {/* Info Card */}
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-stone-100 group-hover:text-[#D4AF37] transition-colors">
                      {currentHeroNft.title}
                    </h3>
                    <p className="text-xs text-stone-400">by {currentHeroNft.artistName}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-stone-500 uppercase block">Reserve Price</span>
                    <span className="gold-gradient-text font-display font-bold text-lg">{currentHeroNft.priceEth} ETH</span>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </section>

      {/* 2. Live Activity Ticker Bar */}
      <LiveActivityTicker />

      {/* 3. Featured Drops & Trending Artworks */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 pb-4 border-b border-stone-800">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Curated Selection</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl gold-gradient-text mt-1">Trending Masterpieces</h2>
          </div>
          <button
            onClick={() => setActiveView('marketplace')}
            className="mt-4 sm:mt-0 flex items-center gap-1 text-xs font-bold text-[#D4AF37] hover:text-white transition-colors"
          >
            <span>View All Works ({nfts.length})</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {nfts.slice(0, 4).map((nft) => (
            <ArtworkCard key={nft.id} nft={nft} />
          ))}
        </div>

      </section>

      {/* 4. Curated Collections Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl gold-glass-card p-8 sm:p-12 relative overflow-hidden border border-yellow-500/20">
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Themed Vault Series</span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-stone-100">
                Genesis Aurum & Cybernetic Imperium
              </h2>
              <p className="text-stone-400 text-sm leading-relaxed max-w-lg">
                Explore sovereign digital collections meticulously designed by internationally acclaimed digital sculptors and generative programmers.
              </p>
              <button
                onClick={() => setActiveView('collections')}
                className="flex items-center gap-2 rounded-full gold-gradient-bg px-6 py-3 text-xs font-bold text-black hover:gold-gradient-bg-hover transition-all"
              >
                <Layers className="h-4 w-4" />
                <span>Explore All Collections</span>
              </button>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {COLLECTIONS.slice(0, 2).map((col) => (
                <div
                  key={col.id}
                  onClick={() => setActiveView('collections')}
                  className="group rounded-2xl bg-stone-900/80 p-3 border border-stone-800 hover:border-[#D4AF37] cursor-pointer transition-all"
                >
                  <img src={col.coverImage} alt={col.name} className="h-32 w-full rounded-xl object-cover mb-3" />
                  <h4 className="font-display font-bold text-sm text-stone-100 group-hover:text-[#D4AF37] transition-colors">{col.name}</h4>
                  <p className="text-[10px] text-stone-400">Floor: {col.floorPriceEth} ETH</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* 5. Featured Master Artists Carousel/Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Master Creators</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-stone-100 mt-1">Featured Sovereign Artists</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ARTISTS.map((artist) => (
            <div
              key={artist.id}
              onClick={() => {
                setSelectedArtistId(artist.id);
                setActiveView('artist');
              }}
              className="group relative rounded-2xl gold-glass-card p-5 cursor-pointer transition-all hover:-translate-y-1"
            >
              <div className="relative h-24 w-full rounded-xl overflow-hidden mb-8">
                <img src={artist.bannerImage} alt={artist.name} className="h-full w-full object-cover" />
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  className="absolute -bottom-5 left-4 h-12 w-12 rounded-full object-cover border-2 border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display font-bold text-base text-stone-100 group-hover:text-[#D4AF37] transition-colors">{artist.name}</h3>
                  <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" />
                </div>
                <p className="text-xs text-stone-500 font-mono">{artist.handle}</p>
              </div>

              <p className="text-xs text-stone-400 line-clamp-2 mt-3 leading-relaxed">{artist.bio}</p>

              <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-stone-500 uppercase block">Total Volume</span>
                  <span className="gold-gradient-text font-bold">{artist.totalSalesVolumeEth} ETH</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-500 uppercase block">Floor</span>
                  <span className="text-stone-200 font-bold">{artist.floorPriceEth} ETH</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 6. "How It Works" Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Seamless Web3 Protocol</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-stone-100 mt-1">How AUREUS Works</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="rounded-2xl bg-stone-900/60 p-6 border border-stone-800 text-left space-y-3 hover:border-yellow-500/30 transition-all">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] font-display font-bold">
              01
            </div>
            <h3 className="font-display font-bold text-base text-stone-100">Connect Web3 Vault</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Link your MetaMask, Phantom, Coinbase, or email to initialize your private collector vault.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-900/60 p-6 border border-stone-800 text-left space-y-3 hover:border-yellow-500/30 transition-all">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] font-display font-bold">
              02
            </div>
            <h3 className="font-display font-bold text-base text-stone-100">Browse Curated Art</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Filter rare 1/1 sculptures, generative gold series, and verified drops across multiple blockchains.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-900/60 p-6 border border-stone-800 text-left space-y-3 hover:border-yellow-500/30 transition-all">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] font-display font-bold">
              03
            </div>
            <h3 className="font-display font-bold text-base text-stone-100">Bid or Buy Direct</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Place live bids on timed auctions or collect instantly with ETH, SOL, or credit card on-ramp.
            </p>
          </div>

          <div className="rounded-2xl bg-stone-900/60 p-6 border border-stone-800 text-left space-y-3 hover:border-yellow-500/30 transition-all">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] font-display font-bold">
              04
            </div>
            <h3 className="font-display font-bold text-base text-stone-100">Immutable Ownership</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Verify provenance on chain and access high-res digital assets and digital certificates of authenticity.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
};
