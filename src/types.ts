export type Blockchain = 'Ethereum' | 'Solana' | 'Polygon' | 'Base';
export type NFTCategory = '3D Sculpture' | 'Generative Art' | 'Surrealism' | 'Digital Fine Art' | 'Audio-Visual' | 'Monolithic Architecture';
export type SaleType = 'fixed' | 'auction';

export interface Bid {
  id: string;
  bidderAddress: string;
  bidderName: string;
  bidderAvatar?: string;
  amountEth: number;
  amountUsd: number;
  timestamp: string;
}

export interface OwnershipHistory {
  event: 'Minted' | 'Transferred' | 'Listed' | 'Sale' | 'Bid';
  from: string;
  to: string;
  priceEth?: number;
  timestamp: string;
  txHash: string;
}

export interface NFTItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  artistName: string;
  artistHandle: string;
  artistAvatar: string;
  artistVerified: boolean;
  priceEth: number;
  priceUsd: number;
  highestBidEth?: number;
  highestBidUsd?: number;
  blockchain: Blockchain;
  category: NFTCategory;
  saleType: SaleType;
  edition: string; // e.g. "1 of 1" or "3 of 50"
  royaltyPercent: number;
  contractAddress: string;
  tokenId: string;
  tokenStandard: 'ERC-721' | 'ERC-1155' | 'SPL';
  ipfsHash: string;
  likesCount: number;
  viewsCount: number;
  auctionEndsAt?: string; // ISO string for timer
  collectionName: string;
  collectionId: string;
  featured?: boolean;
  provenance: OwnershipHistory[];
  bids: Bid[];
  tags: string[];
}

export interface ArtistProfile {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bannerImage: string;
  bio: string;
  verified: boolean;
  totalSalesVolumeEth: number;
  floorPriceEth: number;
  followersCount: number;
  walletAddress: string;
  socials: {
    twitter?: string;
    instagram?: string;
    website?: string;
  };
}

export interface Collection {
  id: string;
  name: string;
  creatorName: string;
  creatorAvatar: string;
  coverImage: string;
  bannerImage: string;
  description: string;
  floorPriceEth: number;
  volumeTradedEth: number;
  itemCount: number;
  ownersCount: number;
  blockchain: Blockchain;
  verified: boolean;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  walletType: 'metamask' | 'coinbase' | 'walletconnect' | 'phantom' | null;
  balanceEth: number;
  balanceUsd: number;
  network: Blockchain;
}

export interface CartItem {
  nft: NFTItem;
  addedAt: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'sale' | 'bid' | 'mint' | 'outbid' | 'drop';
  linkNftId?: string;
}

export interface TransactionRecord {
  id: string;
  txHash: string;
  nftTitle: string;
  nftImageUrl: string;
  amountEth: number;
  amountUsd: number;
  type: 'Purchase' | 'Mint' | 'Bid' | 'Sale';
  timestamp: string;
  status: 'Confirmed' | 'Pending';
}
