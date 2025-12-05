import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { Cpu, TrendingUp, Wallet, BarChart3, Zap, Menu, X } from 'lucide-react';
import Dashboard from './components/Dashboard';
import TradingBots from './components/TradingBots';
import DeSci from './components/DeSci';
import Portfolio from './components/Portfolio';

type Tab = 'dashboard' | 'trading' | 'desci' | 'portfolio';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: BarChart3 },
    { id: 'trading' as Tab, label: 'AI Trading', icon: TrendingUp },
    { id: 'desci' as Tab, label: 'DeSci', icon: Cpu },
    { id: 'portfolio' as Tab, label: 'Portfolio', icon: Wallet },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-glow">
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Abstract AI
                </h1>
                <p className="text-xs text-text-secondary">Financial Suite</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-250 ${
                      activeTab === tab.id
                        ? 'bg-primary/20 text-accent border border-primary/30'
                        : 'text-text-secondary hover:text-text hover:bg-surface'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Wallet Connect */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <ConnectButton />
              </div>
              <div className="sm:hidden">
                <ConnectButton showBalance={false} chainStatus="none" />
              </div>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md hover:bg-surface transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-text" />
                ) : (
                  <Menu className="w-6 h-6 text-text" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t border-gray-800">
              <div className="grid grid-cols-2 gap-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-md transition-all duration-250 ${
                        activeTab === tab.id
                          ? 'bg-primary/20 text-accent border border-primary/30'
                          : 'text-text-secondary hover:text-text hover:bg-surface'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="font-medium text-sm">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-glow mb-6 animate-pulse-glow">
              <Zap className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold mb-4">Welcome to Abstract AI</h2>
            <p className="text-base sm:text-lg text-text-secondary mb-8 max-w-md">
              Connect your Abstract Global Wallet to access AI-powered trading, DeSci contributions, and passive income opportunities.
            </p>
            <ConnectButton />
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'trading' && <TradingBots />}
            {activeTab === 'desci' && <DeSci />}
            {activeTab === 'portfolio' && <Portfolio />}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 sm:mt-20 border-t border-gray-800 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <p className="text-xs sm:text-sm text-text-secondary text-center sm:text-left">
              © 2024 Abstract AI Financial Suite. Built on Abstract Testnet.
            </p>
            <div className="flex items-center space-x-4 sm:space-x-6">
              <a href="https://docs.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-text-secondary hover:text-accent transition-colors">
                Docs
              </a>
              <a href="https://explorer.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-text-secondary hover:text-accent transition-colors">
                Explorer
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;