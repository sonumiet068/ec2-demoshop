import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Search, ShoppingBag, Wallet, Bell, Sun, Moon, PlusCircle, LayoutGrid, Compass, Layers, User, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';

export const Navbar: React.FC<{ onOpenCart: () => void }> = ({ onOpenCart }) => {
  const {
    wallet,
    disconnectWallet,
    theme,
    toggleTheme,
    activeView,
    setActiveView,
    searchQuery,
    setSearchQuery,
    cart,
    unreadCount,
    notifications,
    markNotificationRead,
    clearAllNotifications,
    setOpenWalletModal
  } = useWallet();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showWalletDropdown, setShowWalletDropdown] = useState(false);

  const cartItemCount = cart.length;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-yellow-500/10 bg-[#0A0A0A]/90 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setActiveView('home')} 
            className="group flex items-center gap-2 text-left focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-gradient-to-br from-[#E5C687] via-[#D4AF37] to-[#B08D57] shadow-lg shadow-yellow-500/10 transition-transform duration-300 group-hover:scale-105">
              <span className="font-display text-xl font-bold text-black tracking-tighter">A</span>
            </div>
            <div className="flex flex-col">
              <span className="gold-gradient-text font-display text-2xl font-bold tracking-wider">AUREUS</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-stone-400 font-medium -mt-1">Digital Fine Art</span>
            </div>
          </button>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              id="nav-explore"
              onClick={() => setActiveView('marketplace')}
              className={`flex items-center gap-1.5 transition-colors ${
                activeView === 'marketplace' ? 'text-[#D4AF37] font-semibold' : 'text-stone-300 hover:text-white'
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Explore</span>
            </button>

            <button
              id="nav-collections"
              onClick={() => setActiveView('collections')}
              className={`flex items-center gap-1.5 transition-colors ${
                activeView === 'collections' ? 'text-[#D4AF37] font-semibold' : 'text-stone-300 hover:text-white'
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>Collections</span>
            </button>

            <button
              id="nav-create"
              onClick={() => setActiveView('create')}
              className={`flex items-center gap-1.5 transition-colors ${
                activeView === 'create' ? 'text-[#D4AF37] font-semibold' : 'text-stone-300 hover:text-white'
              }`}
            >
              <PlusCircle className="h-4 w-4 text-[#D4AF37]" />
              <span className="gold-gradient-text font-medium">Create / Mint</span>
            </button>

            <button
              id="nav-dashboard"
              onClick={() => setActiveView('dashboard')}
              className={`flex items-center gap-1.5 transition-colors ${
                activeView === 'dashboard' ? 'text-[#D4AF37] font-semibold' : 'text-stone-300 hover:text-white'
              }`}
            >
              <User className="h-4 w-4" />
              <span>Vault / Profile</span>
            </button>
          </nav>
        </div>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center flex-1 max-w-xs mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeView !== 'marketplace') {
                  setActiveView('marketplace');
                }
              }}
              placeholder="Search 1/1 artworks, artists, drops..."
              className="w-full rounded-full border border-yellow-500/20 bg-stone-900/80 py-2 pl-9 pr-4 text-xs text-stone-100 placeholder-stone-500 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all"
            />
          </div>
        </div>

        {/* Right Actions: Theme, Cart, Notifications, Wallet */}
        <div className="flex items-center gap-3">
          
          {/* Theme Switcher */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            title="Toggle Light Ivory / Dark Luxury Mode"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-yellow-500/20 bg-stone-900/60 text-stone-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Cart Trigger */}
          <button
            id="cart-btn"
            onClick={onOpenCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-yellow-500/20 bg-stone-900/60 text-stone-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#D4AF37] text-[10px] font-bold text-black animate-pulse">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Notifications Trigger */}
          <div className="relative">
            <button
              id="notifications-btn"
              onClick={() => setShowNotifDropdown(!showNotifDropdown)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-yellow-500/20 bg-stone-900/60 text-stone-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-black">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifDropdown && (
              <div className="absolute right-0 mt-3 w-80 rounded-xl gold-glass-card p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                  <span className="font-display font-semibold text-sm gold-gradient-text">Activity Alerts</span>
                  {notifications.length > 0 && (
                    <button onClick={clearAllNotifications} className="text-[11px] text-stone-400 hover:text-[#D4AF37]">Clear all</button>
                  )}
                </div>
                <div className="mt-3 max-h-64 overflow-y-auto space-y-2">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-stone-500 text-center py-4">No recent activity</p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => markNotificationRead(notif.id)}
                        className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          notif.read ? 'border-stone-800 bg-stone-900/30 text-stone-400' : 'border-yellow-500/30 bg-yellow-500/5 text-stone-200'
                        }`}
                      >
                        <div className="flex items-center justify-between font-medium text-[#D4AF37]">
                          <span>{notif.title}</span>
                          <span className="text-[10px] text-stone-500">{notif.timestamp}</span>
                        </div>
                        <p className="mt-1 text-[11px] text-stone-300 leading-snug">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Wallet Connect Button */}
          {wallet.isConnected ? (
            <div className="relative">
              <button
                id="wallet-user-btn"
                onClick={() => setShowWalletDropdown(!showWalletDropdown)}
                className="flex items-center gap-2 rounded-full border border-yellow-500/40 bg-gradient-to-r from-stone-900 via-stone-900 to-yellow-950/40 px-3.5 py-2 text-xs font-medium text-stone-100 hover:border-[#D4AF37] transition-all shadow-lg shadow-yellow-500/5"
              >
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="gold-gradient-text font-bold">{wallet.balanceEth.toFixed(2)} ETH</span>
                <span className="text-stone-400">|</span>
                <span className="text-stone-300 font-mono">{wallet.address?.substring(0, 6)}...</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
              </button>

              {/* Wallet Dropdown Menu */}
              {showWalletDropdown && (
                <div className="absolute right-0 mt-3 w-64 rounded-xl gold-glass-card p-4 shadow-2xl z-50">
                  <div className="flex items-center gap-3 pb-3 border-b border-stone-800">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#D4AF37]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-stone-200">AUREUS Member</span>
                      <span className="text-[10px] text-stone-400 font-mono">{wallet.address}</span>
                    </div>
                  </div>

                  <div className="py-3 border-b border-stone-800 space-y-1.5 text-xs">
                    <div className="flex justify-between text-stone-400">
                      <span>Vault Balance:</span>
                      <span className="text-stone-100 font-bold">{wallet.balanceEth.toFixed(2)} ETH (${wallet.balanceUsd.toLocaleString()})</span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Network:</span>
                      <span className="text-[#D4AF37] font-medium">{wallet.network}</span>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2">
                    <button
                      onClick={() => {
                        setActiveView('dashboard');
                        setShowWalletDropdown(false);
                      }}
                      className="w-full text-left rounded-lg bg-stone-900/80 px-3 py-2 text-xs text-stone-200 hover:bg-stone-800 transition-colors"
                    >
                      My Dashboard & Collections
                    </button>
                    <button
                      onClick={() => {
                        disconnectWallet();
                        setShowWalletDropdown(false);
                      }}
                      className="w-full text-left rounded-lg bg-red-950/30 border border-red-500/20 px-3 py-2 text-xs text-red-400 hover:bg-red-900/40 transition-colors"
                    >
                      Disconnect Wallet
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              id="connect-wallet-btn"
              onClick={() => setOpenWalletModal(true)}
              className="group relative flex items-center gap-2 overflow-hidden rounded-full gold-gradient-bg px-5 py-2.5 text-xs font-bold text-black shadow-lg shadow-yellow-500/10 hover:gold-gradient-bg-hover transition-all duration-300"
            >
              <Wallet className="h-4 w-4 transition-transform group-hover:scale-110" />
              <span>Connect Wallet</span>
            </button>
          )}

        </div>
      </div>

      {/* Mobile Sub-Nav */}
      <div className="flex md:hidden items-center justify-around border-t border-yellow-500/10 bg-[#0A0A0A] py-2 px-4 text-xs font-medium">
        <button
          onClick={() => setActiveView('marketplace')}
          className={`flex flex-col items-center gap-0.5 ${activeView === 'marketplace' ? 'text-[#D4AF37]' : 'text-stone-400'}`}
        >
          <Compass className="h-4 w-4" />
          <span>Explore</span>
        </button>
        <button
          onClick={() => setActiveView('collections')}
          className={`flex flex-col items-center gap-0.5 ${activeView === 'collections' ? 'text-[#D4AF37]' : 'text-stone-400'}`}
        >
          <Layers className="h-4 w-4" />
          <span>Collections</span>
        </button>
        <button
          onClick={() => setActiveView('create')}
          className={`flex flex-col items-center gap-0.5 ${activeView === 'create' ? 'text-[#D4AF37]' : 'text-stone-400'}`}
        >
          <PlusCircle className="h-4 w-4" />
          <span>Mint</span>
        </button>
        <button
          onClick={() => setActiveView('dashboard')}
          className={`flex flex-col items-center gap-0.5 ${activeView === 'dashboard' ? 'text-[#D4AF37]' : 'text-stone-400'}`}
        >
          <User className="h-4 w-4" />
          <span>Vault</span>
        </button>
      </div>
    </header>
  );
};
