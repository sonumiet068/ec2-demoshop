import React, { useState, useEffect } from 'react';
import { useWallet } from '../context/WalletContext';
import { ETH_TO_USD_RATE } from '../data/nfts';
import { ArtworkCard } from '../components/ArtworkCard';
import {
  ArrowLeft,
  Heart,
  Share2,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Gavel,
  ShoppingBag,
  ExternalLink,
  Copy,
  Check,
  Layers,
  Sparkles,
  History,
  Tag,
  Maximize2
} from 'lucide-react';

export const ArtworkDetailView: React.FC = () => {
  const {
    nfts,
    selectedNftId,
    setActiveView,
    favorites,
    toggleFavorite,
    addToCart,
    setOpenBidModal,
    setTargetNftForModal,
    setSelectedArtistId
  } = useWallet();

  const [copiedHash, setCopiedHash] = useState(false);
  const [activeTab, setActiveTab] = useState<'provenance' | 'bids' | 'details'>('provenance');
  const [isZoomed, setIsZoomed] = useState(false);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 18, minutes: 42, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nft = nfts.find(item => item.id === selectedNftId) || nfts[0];
  const isLiked = favorites.includes(nft.id);

  const handleCopyContract = () => {
    navigator.clipboard.writeText(nft.contractAddress);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const relatedNfts = nfts.filter(item => item.collectionId === nft.collectionId && item.id !== nft.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Back Button */}
      <button
        onClick={() => setActiveView('marketplace')}
        className="flex items-center gap-2 text-xs font-semibold text-stone-400 hover:text-[#D4AF37] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Gallery</span>
      </button>

      {/* Main Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Artwork Image + Full View */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative group overflow-hidden rounded-3xl gold-glass-card border border-yellow-500/20 p-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-stone-900">
              <img
                src={nft.imageUrl}
                alt={nft.title}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-transform duration-500 ${isZoomed ? 'scale-125 cursor-zoom-out' : 'group-hover:scale-105 cursor-zoom-in'}`}
                onClick={() => setIsZoomed(!isZoomed)}
              />

              {/* Action Buttons Overlay */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  onClick={() => setIsZoomed(!isZoomed)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-black/70 backdrop-blur-md text-stone-200 hover:text-[#D4AF37] border border-stone-800"
                  title="Toggle High-Res Zoom"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => toggleFavorite(nft.id)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full bg-black/70 backdrop-blur-md transition-colors ${
                    isLiked ? 'text-red-500 bg-red-950/60 border border-red-500/40' : 'text-stone-200 hover:text-white border border-stone-800'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Edition Badge */}
              <div className="absolute bottom-4 left-4 rounded-full bg-black/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-[#D4AF37] border border-yellow-500/30">
                Edition {nft.edition}
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {nft.tags.map(tag => (
              <span key={tag} className="rounded-full bg-stone-900 px-3 py-1 text-[11px] font-medium text-stone-400 border border-stone-800">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Title, Artist, Price, Bidding & Tabs */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Collection Tag */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
              {nft.collectionName}
            </span>
            <span className="rounded-full bg-stone-900/80 px-2.5 py-0.5 text-[10px] text-stone-400 font-mono border border-stone-800">
              {nft.blockchain}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-stone-100 leading-tight">
            {nft.title}
          </h1>

          {/* Artist Card */}
          <div
            onClick={() => {
              setSelectedArtistId('artist-aurelius');
              setActiveView('artist');
            }}
            className="flex items-center justify-between rounded-2xl bg-stone-900/60 p-3.5 border border-stone-800 hover:border-[#D4AF37] cursor-pointer transition-all"
          >
            <div className="flex items-center gap-3">
              <img src={nft.artistAvatar} alt={nft.artistName} className="h-10 w-10 rounded-full object-cover border border-[#D4AF37]" />
              <div>
                <span className="text-[10px] uppercase text-stone-500 font-semibold block">Creator</span>
                <div className="flex items-center gap-1.5 font-display font-bold text-sm text-stone-200">
                  <span>{nft.artistName}</span>
                  {nft.artistVerified && <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" />}
                </div>
              </div>
            </div>
            <span className="text-xs text-[#D4AF37] font-semibold">{nft.royaltyPercent}% Royalty</span>
          </div>

          {/* Description */}
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            {nft.description}
          </p>

          {/* Price & Auction Box */}
          <div className="rounded-2xl gold-glass-card p-6 border border-yellow-500/30 space-y-4">
            
            {nft.saleType === 'auction' && (
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                  <Clock className="h-4 w-4 animate-pulse" />
                  <span>Auction Closes In</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-stone-100 font-bold text-sm">
                  <span className="bg-stone-900 px-2 py-1 rounded border border-stone-800">{timeLeft.hours}h</span>
                  <span>:</span>
                  <span className="bg-stone-900 px-2 py-1 rounded border border-stone-800">{timeLeft.minutes}m</span>
                  <span>:</span>
                  <span className="bg-stone-900 px-2 py-1 rounded border border-stone-800">{timeLeft.seconds}s</span>
                </div>
              </div>
            )}

            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400 block">
                  {nft.saleType === 'auction' ? 'Current Reserve Bid' : 'Direct Acquisition Price'}
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="gold-gradient-text font-display font-bold text-3xl">
                    {nft.saleType === 'auction' ? (nft.highestBidEth || nft.priceEth) : nft.priceEth} {nft.blockchain === 'Solana' ? 'SOL' : 'ETH'}
                  </span>
                  <span className="text-xs text-stone-400 font-medium">
                    (${(nft.saleType === 'auction' ? (nft.highestBidUsd || nft.priceUsd) : nft.priceUsd).toLocaleString()} USD)
                  </span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-3 pt-2">
              {nft.saleType === 'auction' ? (
                <button
                  onClick={() => {
                    setTargetNftForModal(nft);
                    setOpenBidModal(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl gold-gradient-bg py-3.5 text-xs font-bold text-black shadow-lg shadow-yellow-500/10 hover:gold-gradient-bg-hover transition-all"
                >
                  <Gavel className="h-4 w-4" />
                  <span>Place High Bid</span>
                </button>
              ) : (
                <button
                  onClick={() => addToCart(nft)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl gold-gradient-bg py-3.5 text-xs font-bold text-black shadow-lg shadow-yellow-500/10 hover:gold-gradient-bg-hover transition-all"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Acquire Artwork</span>
                </button>
              )}
            </div>

          </div>

          {/* Metadata & Provenance Tabs */}
          <div className="space-y-4">
            
            <div className="flex border-b border-stone-800 text-xs font-bold">
              <button
                onClick={() => setActiveTab('provenance')}
                className={`pb-3 pr-4 border-b-2 transition-all ${activeTab === 'provenance' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-stone-500 hover:text-stone-300'}`}
              >
                Provenance Timeline
              </button>
              <button
                onClick={() => setActiveTab('bids')}
                className={`pb-3 px-4 border-b-2 transition-all ${activeTab === 'bids' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-stone-500 hover:text-stone-300'}`}
              >
                Bid History ({nft.bids.length})
              </button>
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-3 px-4 border-b-2 transition-all ${activeTab === 'details' ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-stone-500 hover:text-stone-300'}`}
              >
                Contract Details
              </button>
            </div>

            {/* Provenance Tab Content */}
            {activeTab === 'provenance' && (
              <div className="space-y-3">
                {nft.provenance.length === 0 ? (
                  <p className="text-xs text-stone-500">Minted directly on chain.</p>
                ) : (
                  nft.provenance.map((prov, i) => (
                    <div key={i} className="flex items-center justify-between rounded-xl bg-stone-900/40 p-3 border border-stone-800 text-xs">
                      <div>
                        <span className="font-bold text-[#D4AF37] block">{prov.event}</span>
                        <span className="text-[10px] text-stone-400">By {prov.from} → {prov.to}</span>
                      </div>
                      <div className="text-right">
                        {prov.priceEth ? <span className="font-bold text-stone-200 block">{prov.priceEth} ETH</span> : null}
                        <span className="text-[10px] text-stone-500 font-mono">{prov.timestamp}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Bids Tab Content */}
            {activeTab === 'bids' && (
              <div className="space-y-3">
                {nft.bids.length === 0 ? (
                  <p className="text-xs text-stone-500">No active bids yet. Be the first to place a reserve bid.</p>
                ) : (
                  nft.bids.map((bid) => (
                    <div key={bid.id} className="flex items-center justify-between rounded-xl bg-stone-900/40 p-3 border border-stone-800 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold">
                          B
                        </div>
                        <div>
                          <span className="font-bold text-stone-200 block">{bid.bidderName}</span>
                          <span className="text-[10px] text-stone-500">{bid.timestamp}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="gold-gradient-text font-bold text-sm">{bid.amountEth} ETH</span>
                        <span className="text-[10px] text-stone-500 block">${bid.amountUsd.toLocaleString()}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Contract Details Content */}
            {activeTab === 'details' && (
              <div className="rounded-xl bg-stone-900/60 p-4 border border-stone-800 text-xs space-y-2.5">
                <div className="flex justify-between items-center text-stone-400">
                  <span>Contract Address:</span>
                  <button onClick={handleCopyContract} className="flex items-center gap-1 font-mono text-[#D4AF37] hover:underline">
                    <span>{nft.contractAddress}</span>
                    {copiedHash ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  </button>
                </div>
                <div className="flex justify-between items-center text-stone-400">
                  <span>Token ID:</span>
                  <span className="font-mono text-stone-200 font-semibold">{nft.tokenId}</span>
                </div>
                <div className="flex justify-between items-center text-stone-400">
                  <span>Token Standard:</span>
                  <span className="text-stone-200 font-semibold">{nft.tokenStandard}</span>
                </div>
                <div className="flex justify-between items-center text-stone-400">
                  <span>IPFS Metadata Hash:</span>
                  <span className="font-mono text-stone-400 truncate max-w-[150px]">{nft.ipfsHash}</span>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Related Works Section */}
      {relatedNfts.length > 0 && (
        <div className="pt-12 border-t border-stone-800 space-y-6">
          <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">More From Collection</span>
          <h2 className="font-display font-bold text-2xl text-stone-100">{nft.collectionName} Series</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedNfts.map(item => (
              <ArtworkCard key={item.id} nft={item} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
