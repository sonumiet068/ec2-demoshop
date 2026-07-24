import React, { useState } from 'react';
import { WalletProvider, useWallet } from './context/WalletContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WalletModal } from './components/WalletModal';
import { BidModal } from './components/BidModal';
import { CheckoutModal } from './components/CheckoutModal';

import { HomeView } from './views/HomeView';
import { MarketplaceView } from './views/MarketplaceView';
import { ArtworkDetailView } from './views/ArtworkDetailView';
import { ArtistProfileView } from './views/ArtistProfileView';
import { CreateMintView } from './views/CreateMintView';
import { CollectionsView } from './views/CollectionsView';
import { DashboardView } from './views/DashboardView';

const MainAppContent: React.FC = () => {
  const { activeView, setOpenCheckoutModal } = useWallet();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-stone-100 font-sans antialiased selection:bg-[#D4AF37] selection:text-black">
      
      {/* Top Navbar */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} />

      {/* Cart Slide-over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          setOpenCheckoutModal(true);
        }}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {activeView === 'home' && <HomeView />}
        {activeView === 'marketplace' && <MarketplaceView />}
        {activeView === 'nft-detail' && <ArtworkDetailView />}
        {activeView === 'artist' && <ArtistProfileView />}
        {activeView === 'create' && <CreateMintView />}
        {activeView === 'collections' && <CollectionsView />}
        {activeView === 'dashboard' && <DashboardView />}
      </main>

      {/* Global Modals */}
      <WalletModal />
      <BidModal />
      <CheckoutModal />

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default function App() {
  return (
    <WalletProvider>
      <MainAppContent />
    </WalletProvider>
  );
}
