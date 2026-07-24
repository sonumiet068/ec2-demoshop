import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { NFTItem, WalletState, CartItem, NotificationItem, TransactionRecord, Blockchain, Bid } from '../types';
import { INITIAL_NFTS, ETH_TO_USD_RATE } from '../data/nfts';
import confetti from 'canvas-confetti';

interface WalletContextType {
  wallet: WalletState;
  connectWallet: (walletType: 'metamask' | 'coinbase' | 'walletconnect' | 'phantom') => void;
  disconnectWallet: () => void;
  switchNetwork: (network: Blockchain) => void;
  
  nfts: NFTItem[];
  favorites: string[];
  toggleFavorite: (nftId: string) => void;
  
  cart: CartItem[];
  addToCart: (nft: NFTItem) => void;
  removeFromCart: (nftId: string) => void;
  clearCart: () => void;
  cartTotalEth: number;
  
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  unreadCount: number;
  
  transactions: TransactionRecord[];
  
  placeBid: (nftId: string, amountEth: number) => { success: boolean; message: string };
  buyNft: (nft: NFTItem) => Promise<{ success: boolean; txHash: string }>;
  mintNft: (newNftData: Partial<NFTItem>) => Promise<{ success: boolean; mintedNft: NFTItem; txHash: string }>;
  
  theme: 'dark' | 'light-ivory';
  toggleTheme: () => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  activeView: 'home' | 'marketplace' | 'nft-detail' | 'artist' | 'create' | 'collections' | 'dashboard';
  setActiveView: (view: 'home' | 'marketplace' | 'nft-detail' | 'artist' | 'create' | 'collections' | 'dashboard') => void;
  selectedNftId: string | null;
  setSelectedNftId: (id: string | null) => void;
  selectedArtistId: string | null;
  setSelectedArtistId: (id: string | null) => void;
  
  openWalletModal: boolean;
  setOpenWalletModal: (open: boolean) => void;
  openCheckoutModal: boolean;
  setOpenCheckoutModal: (open: boolean) => void;
  openBidModal: boolean;
  setOpenBidModal: (open: boolean) => void;
  targetNftForModal: NFTItem | null;
  setTargetNftForModal: (nft: NFTItem | null) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: null,
    walletType: null,
    balanceEth: 24.5,
    balanceUsd: 24.5 * ETH_TO_USD_RATE,
    network: 'Ethereum'
  });

  const [nfts, setNfts] = useState<NFTItem[]>(() => {
    const saved = localStorage.getItem('aureus_nfts');
    return saved ? JSON.parse(saved) : INITIAL_NFTS;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('aureus_favorites');
    return saved ? JSON.parse(saved) : ['aureus-001', 'aureus-004'];
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light-ivory'>('dark');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [activeView, setActiveView] = useState<'home' | 'marketplace' | 'nft-detail' | 'artist' | 'create' | 'collections' | 'dashboard'>('home');
  const [selectedNftId, setSelectedNftId] = useState<string | null>('aureus-001');
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>('artist-aurelius');

  const [openWalletModal, setOpenWalletModal] = useState(false);
  const [openCheckoutModal, setOpenCheckoutModal] = useState(false);
  const [openBidModal, setOpenBidModal] = useState(false);
  const [targetNftForModal, setTargetNftForModal] = useState<NFTItem | null>(null);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      title: 'Auction Ending Soon',
      message: '"Aethelgard: The Obsidian Monolith" auction ends in less than 19 hours.',
      timestamp: '10m ago',
      read: false,
      type: 'drop',
      linkNftId: 'aureus-001'
    },
    {
      id: 'notif-2',
      title: 'New Bid Placed',
      message: 'Collector_Elegance placed a bid of 12.8 ETH on your watchlist item.',
      timestamp: '2h ago',
      read: false,
      type: 'bid',
      linkNftId: 'aureus-001'
    }
  ]);

  const [transactions, setTransactions] = useState<TransactionRecord[]>([
    {
      id: 'tx-1',
      txHash: '0x8f93a21b449102c98402',
      nftTitle: 'Celestial Oracle VII',
      nftImageUrl: nfts[3]?.imageUrl || '',
      amountEth: 18.0,
      amountUsd: 18.0 * ETH_TO_USD_RATE,
      type: 'Bid',
      timestamp: '2026-07-20 14:10',
      status: 'Confirmed'
    }
  ]);

  useEffect(() => {
    localStorage.setItem('aureus_nfts', JSON.stringify(nfts));
  }, [nfts]);

  useEffect(() => {
    localStorage.setItem('aureus_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light-ivory') {
      root.classList.remove('dark');
      root.classList.add('light-ivory');
    } else {
      root.classList.remove('light-ivory');
      root.classList.add('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light-ivory' : 'dark'));
  };

  const connectWallet = (walletType: 'metamask' | 'coinbase' | 'walletconnect' | 'phantom') => {
    const mockAddress = walletType === 'phantom' 
      ? '8xQ9k...312SOL' 
      : '0x71A9...920f';

    setWallet(prev => ({
      ...prev,
      isConnected: true,
      walletType,
      address: mockAddress
    }));

    setOpenWalletModal(false);

    // Add toast notification
    addNotification({
      title: 'Wallet Connected',
      message: `Successfully connected via ${walletType.toUpperCase()} (${mockAddress})`,
      type: 'drop'
    });
  };

  const disconnectWallet = () => {
    setWallet(prev => ({
      ...prev,
      isConnected: false,
      address: null,
      walletType: null
    }));
  };

  const switchNetwork = (network: Blockchain) => {
    setWallet(prev => ({ ...prev, network }));
    addNotification({
      title: 'Network Switched',
      message: `Switched active blockchain network to ${network}`,
      type: 'drop'
    });
  };

  const toggleFavorite = (nftId: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(nftId);
      const updated = isFav ? prev.filter(id => id !== nftId) : [...prev, nftId];
      
      // Update count on NFT
      setNfts(nftList => nftList.map(item => {
        if (item.id === nftId) {
          return {
            ...item,
            likesCount: isFav ? item.likesCount - 1 : item.likesCount + 1
          };
        }
        return item;
      }));

      return updated;
    });
  };

  const addToCart = (nft: NFTItem) => {
    if (!cart.some(item => item.nft.id === nft.id)) {
      setCart(prev => [...prev, { nft, addedAt: Date.now() }]);
      addNotification({
        title: 'Added to Vault Cart',
        message: `"${nft.title}" added to your checkout bag.`,
        type: 'drop',
        linkNftId: nft.id
      });
    }
  };

  const removeFromCart = (nftId: string) => {
    setCart(prev => prev.filter(item => item.nft.id !== nftId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalEth = cart.reduce((acc, item) => acc + item.nft.priceEth, 0);

  const addNotification = (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const placeBid = (nftId: string, amountEth: number) => {
    if (!wallet.isConnected) {
      setOpenWalletModal(true);
      return { success: false, message: 'Please connect your Web3 wallet to place a bid.' };
    }

    if (amountEth > wallet.balanceEth) {
      return { success: false, message: 'Insufficient ETH balance in connected wallet.' };
    }

    let successMessage = '';

    setNfts(prevNfts => prevNfts.map(item => {
      if (item.id === nftId) {
        const minBid = item.highestBidEth ? item.highestBidEth + 0.1 : item.priceEth;
        if (amountEth < minBid) {
          successMessage = `Bid must be at least ${minBid.toFixed(2)} ETH`;
          return item;
        }

        const newBid: Bid = {
          id: `b-${Date.now()}`,
          bidderAddress: wallet.address || '0xUser...Wallet',
          bidderName: 'Aureus_Vault_Member',
          amountEth,
          amountUsd: amountEth * ETH_TO_USD_RATE,
          timestamp: 'Just now'
        };

        const updatedBids = [newBid, ...(item.bids || [])];

        return {
          ...item,
          highestBidEth: amountEth,
          highestBidUsd: amountEth * ETH_TO_USD_RATE,
          bids: updatedBids
        };
      }
      return item;
    }));

    if (successMessage) {
      return { success: false, message: successMessage };
    }

    // Trigger gold confetti celebration
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#FFF6DA', '#E5C687', '#B08D57']
    });

    // Record tx
    const txHash = `0x${Math.random().toString(16).substring(2, 14)}`;
    const targetNft = nfts.find(n => n.id === nftId);

    setTransactions(prev => [{
      id: `tx-${Date.now()}`,
      txHash,
      nftTitle: targetNft?.title || 'NFT Bid',
      nftImageUrl: targetNft?.imageUrl || '',
      amountEth,
      amountUsd: amountEth * ETH_TO_USD_RATE,
      type: 'Bid',
      timestamp: new Date().toLocaleString(),
      status: 'Confirmed'
    }, ...prev]);

    addNotification({
      title: 'Bid Placed Successfully',
      message: `Your bid of ${amountEth} ETH for "${targetNft?.title}" has been registered on chain (${txHash.substring(0, 10)}...).`,
      type: 'bid',
      linkNftId: nftId
    });

    return { success: true, message: 'Bid recorded successfully!' };
  };

  const buyNft = async (nft: NFTItem): Promise<{ success: boolean; txHash: string }> => {
    if (!wallet.isConnected) {
      setOpenWalletModal(true);
      return { success: false, txHash: '' };
    }

    const txHash = `0x${Math.random().toString(16).substring(2, 16)}${Math.random().toString(16).substring(2, 10)}`;

    // Deduct ETH
    setWallet(prev => ({
      ...prev,
      balanceEth: Math.max(0, prev.balanceEth - nft.priceEth),
      balanceUsd: Math.max(0, (prev.balanceEth - nft.priceEth) * ETH_TO_USD_RATE)
    }));

    // Update provenance
    setNfts(prevNfts => prevNfts.map(item => {
      if (item.id === nft.id) {
        return {
          ...item,
          provenance: [
            {
              event: 'Sale',
              from: item.artistName,
              to: wallet.address || 'AUREUS_Collector',
              priceEth: nft.priceEth,
              timestamp: new Date().toLocaleString(),
              txHash
            },
            ...item.provenance
          ]
        };
      }
      return item;
    }));

    // Add transaction
    setTransactions(prev => [{
      id: `tx-${Date.now()}`,
      txHash,
      nftTitle: nft.title,
      nftImageUrl: nft.imageUrl,
      amountEth: nft.priceEth,
      amountUsd: nft.priceEth * ETH_TO_USD_RATE,
      type: 'Purchase',
      timestamp: new Date().toLocaleString(),
      status: 'Confirmed'
    }, ...prev]);

    removeFromCart(nft.id);

    // Fire Confetti
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#FFD700', '#D4AF37', '#FFF6DA', '#C9A24B']
    });

    addNotification({
      title: 'NFT Acquisition Confirmed!',
      message: `Congratulations! You now own "${nft.title}". Smart contract verified.`,
      type: 'sale',
      linkNftId: nft.id
    });

    return { success: true, txHash };
  };

  const mintNft = async (newNftData: Partial<NFTItem>): Promise<{ success: boolean; mintedNft: NFTItem; txHash: string }> => {
    const txHash = `0x${Math.random().toString(16).substring(2, 16)}`;
    const newId = `aureus-mint-${Date.now()}`;

    const mintedNft: NFTItem = {
      id: newId,
      title: newNftData.title || 'Untitled Sovereign',
      description: newNftData.description || 'Rare Web3 digital creation minted on the AUREUS smart contract protocol.',
      imageUrl: newNftData.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      artistName: 'You (Collector & Artist)',
      artistHandle: '@you_aureus',
      artistAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      artistVerified: true,
      priceEth: newNftData.priceEth || 1.5,
      priceUsd: (newNftData.priceEth || 1.5) * ETH_TO_USD_RATE,
      blockchain: wallet.network,
      category: newNftData.category || 'Digital Fine Art',
      saleType: newNftData.saleType || 'fixed',
      edition: newNftData.edition || '1 of 1',
      royaltyPercent: newNftData.royaltyPercent || 10,
      contractAddress: '0xaureus...mint01',
      tokenId: `${Math.floor(Math.random() * 9000) + 1000}`,
      tokenStandard: 'ERC-721',
      ipfsHash: `Qm${Math.random().toString(36).substring(2, 12)}...`,
      likesCount: 1,
      viewsCount: 12,
      collectionName: newNftData.collectionName || 'Genesis Aurum',
      collectionId: 'col-genesis-aurum',
      tags: newNftData.tags || ['Minted', 'AUREUS', 'DigitalArt'],
      provenance: [
        {
          event: 'Minted',
          from: '0x0000...0000',
          to: wallet.address || '0xUser...Address',
          priceEth: 0,
          timestamp: new Date().toLocaleString(),
          txHash
        }
      ],
      bids: []
    };

    setNfts(prev => [mintedNft, ...prev]);

    setTransactions(prev => [{
      id: `tx-${Date.now()}`,
      txHash,
      nftTitle: mintedNft.title,
      nftImageUrl: mintedNft.imageUrl,
      amountEth: 0.015, // gas fee
      amountUsd: 0.015 * ETH_TO_USD_RATE,
      type: 'Mint',
      timestamp: new Date().toLocaleString(),
      status: 'Confirmed'
    }, ...prev]);

    // Confetti
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#D4AF37', '#FFD700', '#FFF6DA', '#B08D57']
    });

    addNotification({
      title: 'NFT Minted & Deployed',
      message: `"${mintedNft.title}" minted on ${wallet.network}. Contract IPFS verified.`,
      type: 'mint',
      linkNftId: mintedNft.id
    });

    return { success: true, mintedNft, txHash };
  };

  return (
    <WalletContext.Provider value={{
      wallet,
      connectWallet,
      disconnectWallet,
      switchNetwork,
      nfts,
      favorites,
      toggleFavorite,
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      cartTotalEth,
      notifications,
      markNotificationRead,
      clearAllNotifications,
      unreadCount,
      transactions,
      placeBid,
      buyNft,
      mintNft,
      theme,
      toggleTheme,
      searchQuery,
      setSearchQuery,
      activeView,
      setActiveView,
      selectedNftId,
      setSelectedNftId,
      selectedArtistId,
      setSelectedArtistId,
      openWalletModal,
      setOpenWalletModal,
      openCheckoutModal,
      setOpenCheckoutModal,
      openBidModal,
      setOpenBidModal,
      targetNftForModal,
      setTargetNftForModal
    }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
