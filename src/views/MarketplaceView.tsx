import React, { useState, useMemo } from 'react';
import { useWallet } from '../context/WalletContext';
import { ArtworkCard } from '../components/ArtworkCard';
import { NFTCategory, Blockchain, SaleType } from '../types';
import { Search, Filter, LayoutGrid, List, SlidersHorizontal, ArrowUpDown, CheckCircle2, Sparkles, Heart } from 'lucide-react';
import { ETH_TO_USD_RATE } from '../data/nfts';

export const MarketplaceView: React.FC = () => {
  const { nfts, searchQuery, setSearchQuery, favorites, toggleFavorite, setSelectedNftId, setActiveView, addToCart } = useWallet();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedChain, setSelectedChain] = useState<string>('all');
  const [selectedSaleType, setSelectedSaleType] = useState<string>('all');
  const [priceMaxEth, setPriceMaxEth] = useState<number>(20);
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high' | 'popular'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Categories list
  const categories: { label: string; value: string }[] = [
    { label: 'All Masterpieces', value: 'all' },
    { label: '3D Sculpture', value: '3D Sculpture' },
    { label: 'Generative Art', value: 'Generative Art' },
    { label: 'Digital Fine Art', value: 'Digital Fine Art' },
    { label: 'Surrealism', value: 'Surrealism' },
    { label: 'Monolithic Architecture', value: 'Monolithic Architecture' },
    { label: 'Audio-Visual', value: 'Audio-Visual' }
  ];

  const chains: { label: string; value: string }[] = [
    { label: 'All Chains', value: 'all' },
    { label: 'Ethereum', value: 'Ethereum' },
    { label: 'Solana', value: 'Solana' },
    { label: 'Polygon', value: 'Polygon' },
    { label: 'Base', value: 'Base' }
  ];

  // Filter Logic
  const filteredNfts = useMemo(() => {
    return nfts.filter(item => {
      // Search
      const matchSearch = searchQuery === '' || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.artistName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;

      // Chain
      const matchChain = selectedChain === 'all' || item.blockchain === selectedChain;

      // Sale Type
      const matchSaleType = selectedSaleType === 'all' || item.saleType === selectedSaleType;

      // Price Filter
      const itemPrice = item.saleType === 'auction' ? (item.highestBidEth || item.priceEth) : item.priceEth;
      const matchPrice = itemPrice <= priceMaxEth;

      return matchSearch && matchCategory && matchChain && matchSaleType && matchPrice;
    }).sort((a, b) => {
      const priceA = a.saleType === 'auction' ? (a.highestBidEth || a.priceEth) : a.priceEth;
      const priceB = b.saleType === 'auction' ? (b.highestBidEth || b.priceEth) : b.priceEth;

      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      if (sortBy === 'popular') return b.likesCount - a.likesCount;
      return 0; // default newest
    });
  }, [nfts, searchQuery, selectedCategory, selectedChain, selectedSaleType, priceMaxEth, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Explore Gallery</span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl gold-gradient-text mt-1">Sovereign Marketplace</h1>
          <p className="text-xs sm:text-sm text-stone-400 mt-2 max-w-xl">
            Browse rare 1/1 sculptures, generative shaders, and curated NFT masterworks across Ethereum, Solana, Base, and Polygon.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center rounded-xl bg-stone-900 p-1 border border-stone-800">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-[#D4AF37] text-black font-bold' : 'text-stone-400 hover:text-stone-200'}`}
              title="Grid View"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-[#D4AF37] text-black font-bold' : 'text-stone-400 hover:text-stone-200'}`}
              title="List View"
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="relative flex items-center">
            <ArrowUpDown className="absolute left-3 h-4 w-4 text-stone-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-xl border border-yellow-500/20 bg-stone-900 py-2.5 pl-9 pr-8 text-xs text-stone-200 focus:border-[#D4AF37] focus:outline-none appearance-none cursor-pointer"
            >
              <option value="popular">Sort: Most Popular</option>
              <option value="newest">Sort: Newly Listed</option>
              <option value="price-low">Sort: Price Low to High</option>
              <option value="price-high">Sort: Price High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Layout: Filters Bar + Gallery */}
      <div className="space-y-6">
        
        {/* Category Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.value
                  ? 'gold-gradient-bg text-black shadow-lg shadow-yellow-500/10'
                  : 'bg-stone-900/80 text-stone-300 border border-stone-800 hover:border-yellow-500/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Secondary Filter Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-2xl gold-glass-card">
          
          {/* Blockchain Select */}
          <div>
            <label className="text-[10px] uppercase font-bold tracking-wider text-stone-400 block mb-1">Blockchain</label>
            <select
              value={selectedChain}
              onChange={(e) => setSelectedChain(e.target.value)}
              className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-2 px-3 text-xs text-stone-200 focus:border-[#D4AF37] focus:outline-none"
            >
              {chains.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>

          {/* Sale Type Select */}
          <div>
            <label className="text-[10px] uppercase font-bold tracking-wider text-stone-400 block mb-1">Sale Format</label>
            <select
              value={selectedSaleType}
              onChange={(e) => setSelectedSaleType(e.target.value)}
              className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-2 px-3 text-xs text-stone-200 focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="all">All Formats</option>
              <option value="fixed">Fixed Price</option>
              <option value="auction">Live Timed Auctions</option>
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">
              <span>Max Price Cap</span>
              <span className="text-[#D4AF37]">{priceMaxEth} ETH (${(priceMaxEth * ETH_TO_USD_RATE).toLocaleString()})</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="0.5"
              value={priceMaxEth}
              onChange={(e) => setPriceMaxEth(parseFloat(e.target.value))}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
          </div>

        </div>

        {/* Gallery Content */}
        {filteredNfts.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-stone-800 bg-stone-900/30 space-y-3">
            <Sparkles className="h-10 w-10 text-[#D4AF37] mx-auto opacity-50" />
            <h3 className="font-display font-bold text-lg text-stone-200">No Masterpieces Found</h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              Try adjusting your price filter, category selection, or search query.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedChain('all');
                setSelectedSaleType('all');
                setPriceMaxEth(20);
                setSearchQuery('');
              }}
              className="rounded-xl border border-yellow-500/30 bg-stone-900 px-4 py-2 text-xs font-bold text-[#D4AF37] hover:border-[#D4AF37]"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredNfts.map((nft) => (
              <ArtworkCard key={nft.id} nft={nft} />
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-3">
            {filteredNfts.map((nft) => (
              <div
                key={nft.id}
                onClick={() => {
                  setSelectedNftId(nft.id);
                  setActiveView('nft-detail');
                }}
                className="group flex flex-col sm:flex-row items-center justify-between rounded-2xl gold-glass-card p-4 gap-4 cursor-pointer hover:border-[#D4AF37] transition-all"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img src={nft.imageUrl} alt={nft.title} className="h-16 w-16 rounded-xl object-cover border border-yellow-500/20" />
                  <div>
                    <span className="text-[10px] text-[#D4AF37] uppercase font-bold">{nft.category}</span>
                    <h3 className="font-display font-bold text-base text-stone-100 group-hover:text-[#D4AF37] transition-colors">{nft.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-stone-400 mt-0.5">
                      <span>by {nft.artistName}</span>
                      {nft.artistVerified && <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" />}
                      <span>• {nft.edition}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-0 border-stone-800 pt-3 sm:pt-0">
                  <div className="text-right">
                    <span className="text-[10px] text-stone-500 uppercase block">{nft.saleType === 'auction' ? 'Top Bid' : 'Price'}</span>
                    <span className="gold-gradient-text font-display font-bold text-lg">
                      {nft.saleType === 'auction' ? nft.highestBidEth || nft.priceEth : nft.priceEth} {nft.blockchain === 'Solana' ? 'SOL' : 'ETH'}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(nft);
                    }}
                    className="rounded-xl gold-gradient-bg px-4 py-2 text-xs font-bold text-black hover:gold-gradient-bg-hover transition-all"
                  >
                    Collect
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};
