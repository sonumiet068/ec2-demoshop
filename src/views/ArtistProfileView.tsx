import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { ArtworkCard } from '../components/ArtworkCard';
import { ARTISTS } from '../data/nfts';
import { CheckCircle2, Globe, Twitter, Instagram, UserPlus, Sparkles, ExternalLink } from 'lucide-react';

export const ArtistProfileView: React.FC = () => {
  const { nfts, selectedArtistId } = useWallet();
  const [isFollowing, setIsFollowing] = useState(false);

  const artist = ARTISTS.find(a => a.id === selectedArtistId) || ARTISTS[0];
  const artistNfts = nfts.filter(item => item.artistName.toLowerCase() === artist.name.toLowerCase());

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Banner & Avatar Header */}
      <div className="relative rounded-3xl overflow-hidden gold-glass-card border border-yellow-500/20">
        
        {/* Banner */}
        <div className="h-56 sm:h-72 w-full overflow-hidden relative">
          <img src={artist.bannerImage} alt={artist.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        </div>

        {/* Profile Info Row */}
        <div className="relative z-10 px-6 pb-6 pt-0 sm:px-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 -mt-16 sm:-mt-20">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            <img
              src={artist.avatar}
              alt={artist.name}
              className="h-28 w-28 sm:h-36 sm:w-36 rounded-full object-cover border-4 border-[#D4AF37] shadow-2xl shadow-yellow-500/20 bg-stone-900"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-2xl sm:text-4xl text-stone-100">{artist.name}</h1>
                {artist.verified && <CheckCircle2 className="h-6 w-6 text-[#D4AF37]" />}
              </div>
              <p className="text-xs font-mono text-stone-400">{artist.handle} • {artist.walletAddress}</p>
            </div>
          </div>

          {/* Follow CTA & Socials */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsFollowing(!isFollowing)}
              className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold transition-all ${
                isFollowing
                  ? 'bg-stone-800 text-stone-200 border border-stone-700'
                  : 'gold-gradient-bg text-black hover:gold-gradient-bg-hover'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>{isFollowing ? 'Following Artist' : 'Follow Artist'}</span>
            </button>
          </div>

        </div>

      </div>

      {/* Bio & Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-8 space-y-4">
          <h2 className="font-display font-bold text-lg text-stone-200">Artist Biography</h2>
          <p className="text-stone-400 text-sm leading-relaxed">{artist.bio}</p>
        </div>

        <div className="lg:col-span-4 grid grid-cols-3 gap-3 p-4 rounded-2xl gold-glass-card text-center">
          <div>
            <span className="text-[10px] text-stone-500 uppercase block font-semibold">Total Sales</span>
            <span className="gold-gradient-text font-display font-bold text-lg">{artist.totalSalesVolumeEth} ETH</span>
          </div>
          <div>
            <span className="text-[10px] text-stone-500 uppercase block font-semibold">Floor Price</span>
            <span className="text-stone-100 font-display font-bold text-lg">{artist.floorPriceEth} ETH</span>
          </div>
          <div>
            <span className="text-[10px] text-stone-500 uppercase block font-semibold">Followers</span>
            <span className="text-stone-100 font-display font-bold text-lg">{(artist.followersCount / 1000).toFixed(1)}k</span>
          </div>
        </div>

      </div>

      {/* Portfolio Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-stone-800">
          <h2 className="font-display font-bold text-2xl text-stone-100">Created Masterpieces ({artistNfts.length})</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artistNfts.map(nft => (
            <ArtworkCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>

    </div>
  );
};
