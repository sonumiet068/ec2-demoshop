import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Sparkles, Upload, Flame, ShieldCheck, CheckCircle2, ArrowRight, Image as ImageIcon, Wand2, Info } from 'lucide-react';
import { NFTCategory, SaleType, NFTItem } from '../types';
import { ETH_TO_USD_RATE } from '../data/nfts';

export const CreateMintView: React.FC = () => {
  const { mintNft, wallet, setOpenWalletModal, setActiveView, setSelectedNftId } = useWallet();

  // Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [priceEth, setPriceEth] = useState<number>(1.5);
  const [royaltyPercent, setRoyaltyPercent] = useState<number>(7.5);
  const [category, setCategory] = useState<NFTCategory>('Digital Fine Art');
  const [saleType, setSaleType] = useState<SaleType>('fixed');
  const [collectionName, setCollectionName] = useState('Genesis Aurum');

  // AI Generator state
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [isMinting, setIsMinting] = useState(false);

  // Preset Sample Images
  const samplePresets = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80'
  ];

  const handleGenerateAiArt = () => {
    if (!aiPrompt.trim()) return;
    setIsGeneratingAi(true);

    // Simulate AI generation with custom dark luxury gold styling prompt seed
    setTimeout(() => {
      const randomSeeds = [
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80'
      ];
      const selected = randomSeeds[Math.floor(Math.random() * randomSeeds.length)];
      setImageUrl(selected);
      if (!title) setTitle(`Sovereign ${aiPrompt.split(' ')[0] || 'Gen'} No. ${Math.floor(Math.random() * 900) + 100}`);
      if (!description) setDescription(`Generated digital masterwork derived from prompt: "${aiPrompt}". Minted on ${wallet.network}.`);
      setIsGeneratingAi(false);
    }, 1200);
  };

  const handleMintSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wallet.isConnected) {
      setOpenWalletModal(true);
      return;
    }

    if (!imageUrl) {
      alert('Please upload an artwork image or generate one using the AI tool.');
      return;
    }

    setIsMinting(true);

    const res = await mintNft({
      title: title || 'Untitled Masterpiece',
      description,
      imageUrl,
      priceEth,
      royaltyPercent,
      category,
      saleType,
      collectionName
    });

    setIsMinting(false);

    if (res.success) {
      setSelectedNftId(res.mintedNft.id);
      setActiveView('nft-detail');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-stone-800">
        <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Creator Studio</span>
        <h1 className="font-display font-bold text-3xl sm:text-5xl gold-gradient-text mt-1">Mint Sovereign NFT</h1>
        <p className="text-xs sm:text-sm text-stone-400 mt-2 max-w-xl">
          Deploy digital art onto the immutable blockchain ledger. Complete with royalty configuration and IPFS storage verification.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* AI Generator Box */}
          <div className="rounded-2xl bg-stone-900/80 p-5 border border-yellow-500/20 space-y-3">
            <div className="flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-[#D4AF37]" />
              <h3 className="font-display font-bold text-sm text-stone-100">AI Gold Shader Generator</h3>
            </div>
            <p className="text-xs text-stone-400">Enter a concept to generate a luxury digital artwork directly.</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g. Molten 24k gold cybernetic mask in obsidian dark hall..."
                className="flex-1 rounded-xl border border-yellow-500/20 bg-stone-950 px-3.5 py-2 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleGenerateAiArt}
                disabled={isGeneratingAi}
                className="rounded-xl gold-gradient-bg px-4 py-2 text-xs font-bold text-black hover:gold-gradient-bg-hover transition-all"
              >
                {isGeneratingAi ? 'Generating...' : 'Generate'}
              </button>
            </div>
          </div>

          {/* Media Selection / Upload */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-300 block">Artwork Image URL / Sample Selection</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... or select a preset below"
              className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-3 px-4 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
            />

            <div className="flex items-center gap-3 pt-2">
              <span className="text-[10px] text-stone-500 uppercase font-semibold">Presets:</span>
              {samplePresets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setImageUrl(preset)}
                  className={`h-12 w-12 rounded-lg overflow-hidden border-2 transition-all ${imageUrl === preset ? 'border-[#D4AF37]' : 'border-stone-800'}`}
                >
                  <img src={preset} alt={`Preset ${idx}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Title & Description */}
          <form onSubmit={handleMintSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-stone-300 block mb-1">Artwork Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Aethelgard: Obsidian Monolith"
                className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-3 px-4 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-stone-300 block mb-1">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail the creative process, 3D rendering specs, or procedural algorithm..."
                className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-3 px-4 text-xs text-stone-100 placeholder-stone-600 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Category & Sale Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-stone-300 block mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-3 px-3 text-xs text-stone-200 focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="Digital Fine Art">Digital Fine Art</option>
                  <option value="3D Sculpture">3D Sculpture</option>
                  <option value="Generative Art">Generative Art</option>
                  <option value="Surrealism">Surrealism</option>
                  <option value="Monolithic Architecture">Monolithic Architecture</option>
                  <option value="Audio-Visual">Audio-Visual</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-300 block mb-1">Sale Format</label>
                <select
                  value={saleType}
                  onChange={(e) => setSaleType(e.target.value as any)}
                  className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-3 px-3 text-xs text-stone-200 focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="fixed">Fixed Price</option>
                  <option value="auction">Timed Reserve Auction</option>
                </select>
              </div>
            </div>

            {/* Price & Royalty */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-stone-300 block mb-1">Price ({wallet.network === 'Solana' ? 'SOL' : 'ETH'})</label>
                <input
                  type="number"
                  step="0.1"
                  value={priceEth}
                  onChange={(e) => setPriceEth(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-yellow-500/20 bg-stone-900 py-3 px-4 text-xs font-bold text-stone-100 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-stone-300">Secondary Royalty</label>
                  <span className="text-xs font-bold text-[#D4AF37]">{royaltyPercent}%</span>
                </div>
                <input
                  type="range"
                  min="2.5"
                  max="15"
                  step="0.5"
                  value={royaltyPercent}
                  onChange={(e) => setRoyaltyPercent(parseFloat(e.target.value))}
                  className="w-full accent-[#D4AF37] cursor-pointer mt-2"
                />
              </div>
            </div>

            {/* Gas Estimate */}
            <div className="rounded-xl bg-stone-900/60 p-4 border border-stone-800 space-y-2 text-xs text-stone-400">
              <div className="flex justify-between">
                <span>Active Chain:</span>
                <span className="font-semibold text-stone-100">{wallet.network}</span>
              </div>
              <div className="flex justify-between">
                <span>Est. Minting Gas Fee:</span>
                <span className="text-[#D4AF37] font-mono">0.012 ETH (~$39.00)</span>
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={isMinting}
              className="w-full rounded-xl gold-gradient-bg py-4 text-xs font-bold text-black shadow-lg shadow-yellow-500/10 hover:gold-gradient-bg-hover transition-all flex items-center justify-center gap-2"
            >
              {isMinting ? (
                <span>Minting & Recording IPFS Hash...</span>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Mint & Deploy NFT to Marketplace</span>
                </>
              )}
            </button>
          </form>

        </div>

        {/* Right Live Card Preview */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] block">Live Card Preview</span>
          
          <div className="rounded-2xl gold-glass-card p-4 border border-yellow-500/30">
            <div className="aspect-square w-full rounded-xl overflow-hidden bg-stone-950 mb-4 relative">
              {imageUrl ? (
                <img src={imageUrl} alt="Preview" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-stone-600 text-xs">
                  <ImageIcon className="h-8 w-8 mb-2 block opacity-40 mx-auto" />
                  <span>Image Preview Will Appear Here</span>
                </div>
              )}
              <div className="absolute top-3 left-3 rounded-full bg-black/80 px-2.5 py-1 text-[10px] text-[#D4AF37] font-bold">
                Preview 1 of 1
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-stone-500 uppercase font-semibold block">{collectionName}</span>
              <h3 className="font-display font-bold text-lg text-stone-100 line-clamp-1">
                {title || 'Untitled Masterpiece'}
              </h3>
              <p className="text-xs text-stone-400 line-clamp-2">
                {description || 'No description provided yet.'}
              </p>

              <div className="pt-3 border-t border-stone-800 flex justify-between items-baseline">
                <div>
                  <span className="text-[10px] text-stone-500 uppercase block">Price</span>
                  <span className="gold-gradient-text font-display font-bold text-lg">{priceEth} {wallet.network === 'Solana' ? 'SOL' : 'ETH'}</span>
                </div>
                <span className="text-xs text-stone-400">Royalty: {royaltyPercent}%</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
