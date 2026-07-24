import React from 'react';
import { NFTItem } from '../types';
import { useWallet } from '../context/WalletContext';
import { Heart, Clock, CheckCircle2, ShoppingBag, Gavel, ExternalLink } from 'lucide-react';

interface ArtworkCardProps {
  nft: NFTItem;
  onSelect?: (nftId: string) => void;
}

export const ArtworkCard: React.FC<ArtworkCardProps> = ({ nft, onSelect }) => {
  const {
    favorites,
    toggleFavorite,
    addToCart,
    setOpenBidModal,
    setTargetNftForModal,
    setActiveView,
    setSelectedNftId
  } = useWallet();

  const isLiked = favorites.includes(nft.id);

  const handleClickCard = () => {
    setSelectedNftId(nft.id);
    if (onSelect) {
      onSelect(nft.id);
    } else {
      setActiveView('nft-detail');
    }
  };

  const handleQuickBid = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTargetNftForModal(nft);
    setOpenBidModal(true);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(nft);
  };

  return (
    <div
      onClick={handleClickCard}
      className="group relative flex flex-col overflow-hidden rounded-2xl gold-glass-card transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
      id={`nft-card-${nft.id}`}
    >
      {/* Artwork Thumbnail Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-stone-900">
        <img
          src={nft.imageUrl}
          alt={nft.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="rounded-full bg-black/70 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold text-stone-200 border border-yellow-500/20">
            {nft.edition}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(nft.id);
            }}
            className={`flex h-8 w-8 items-center justify-center rounded-full bg-black/60 backdrop-blur-md transition-all ${
              isLiked ? 'text-red-500 bg-red-950/40 border border-red-500/40' : 'text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Auction Timer Overlay if active */}
        {nft.saleType === 'auction' && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/80 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-amber-300 border border-amber-500/30">
            <Clock className="h-3.5 w-3.5 animate-pulse" />
            <span>Auction Live</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4">
        {/* Artist Row */}
        <div className="flex items-center justify-between text-xs mb-2">
          <div className="flex items-center gap-1.5 text-stone-400">
            <img
              src={nft.artistAvatar}
              alt={nft.artistName}
              referrerPolicy="no-referrer"
              className="h-5 w-5 rounded-full object-cover border border-yellow-500/30"
            />
            <span className="truncate max-w-[120px] font-medium hover:text-[#D4AF37] transition-colors">{nft.artistName}</span>
            {nft.artistVerified && <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" />}
          </div>
          <span className="text-[10px] uppercase tracking-wider text-stone-500 font-semibold">{nft.blockchain}</span>
        </div>

        {/* NFT Title */}
        <h3 className="font-display font-bold text-stone-100 text-base group-hover:text-[#D4AF37] transition-colors line-clamp-1 mb-3">
          {nft.title}
        </h3>

        {/* Price Row */}
        <div className="mt-auto pt-3 border-t border-stone-800/80 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-stone-400 block">
              {nft.saleType === 'auction' ? 'Highest Bid' : 'Price'}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="gold-gradient-text font-display font-bold text-lg">
                {nft.saleType === 'auction' ? nft.highestBidEth || nft.priceEth : nft.priceEth} {nft.blockchain === 'Solana' ? 'SOL' : 'ETH'}
              </span>
              <span className="text-[11px] text-stone-500">
                (${(nft.saleType === 'auction' ? (nft.highestBidUsd || nft.priceUsd) : nft.priceUsd).toLocaleString()})
              </span>
            </div>
          </div>

          {/* Action Button */}
          {nft.saleType === 'auction' ? (
            <button
              onClick={handleQuickBid}
              className="flex items-center gap-1 rounded-lg border border-yellow-500/30 bg-stone-900/80 px-3 py-2 text-xs font-semibold text-stone-200 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
            >
              <Gavel className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Bid</span>
            </button>
          ) : (
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-1 rounded-lg gold-gradient-bg px-3 py-2 text-xs font-bold text-black hover:gold-gradient-bg-hover transition-all"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Collect</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
