import { useState } from 'react';
import { Play, Pause, Settings, TrendingUp, AlertCircle } from 'lucide-react';

interface Bot {
  id: string;
  name: string;
  strategy: string;
  status: 'active' | 'inactive' | 'paused';
  allocation: string;
  performance: string;
  trades: number;
}

export default function TradingBots() {
  const [bots, setBots] = useState<Bot[]>([
    {
      id: '1',
      name: 'Momentum Trader',
      strategy: 'Trend Following',
      status: 'active',
      allocation: '$5,000',
      performance: '+15.2%',
      trades: 24,
    },
    {
      id: '2',
      name: 'Mean Reversion',
      strategy: 'Statistical Arbitrage',
      status: 'active',
      allocation: '$3,500',
      performance: '+8.7%',
      trades: 18,
    },
    {
      id: '3',
      name: 'Volatility Hunter',
      strategy: 'Options Strategy',
      status: 'paused',
      allocation: '$2,000',
      performance: '+3.1%',
      trades: 12,
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const toggleBotStatus = (id: string) => {
    setBots(bots.map(bot => {
      if (bot.id === id) {
        return {
          ...bot,
          status: bot.status === 'active' ? 'paused' : 'active'
        };
      }
      return bot;
    }));
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">AI Trading Bots</h2>
          <p className="text-sm sm:text-base text-text-secondary">
            Automated trading strategies powered by AI
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary w-full sm:w-auto"
        >
          Create New Bot
        </button>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm sm:text-base text-blue-400 font-medium mb-1">Gasless Trading</p>
            <p className="text-xs sm:text-sm text-text-secondary">
              All bot transactions are gasless via Abstract Global Wallet's account abstraction
            </p>
          </div>
        </div>
      </div>

      {/* Bots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {bots.map((bot) => (
          <div key={bot.id} className="glow-card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg sm:text-xl font-bold mb-1">{bot.name}</h3>
                <p className="text-xs sm:text-sm text-text-secondary">{bot.strategy}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                bot.status === 'active'
                  ? 'bg-primary/20 text-accent'
                  : bot.status === 'paused'
                  ? 'bg-warning/20 text-warning'
                  : 'bg-gray-700 text-text-secondary'
              }`}>
                {bot.status}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-xs text-text-secondary mb-1">Allocation</p>
                <p className="text-sm sm:text-base font-semibold">{bot.allocation}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary mb-1">Performance</p>
                <p className="text-sm sm:text-base font-semibold text-accent">{bot.performance}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary mb-1">Trades</p>
                <p className="text-sm sm:text-base font-semibold">{bot.trades}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={() => toggleBotStatus(bot.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md font-medium transition-all duration-250 ${
                  bot.status === 'active'
                    ? 'bg-warning/20 text-warning hover:bg-warning/30'
                    : 'bg-primary/20 text-accent hover:bg-primary/30'
                }`}
              >
                {bot.status === 'active' ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span className="text-sm">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span className="text-sm">Activate</span>
                  </>
                )}
              </button>
              <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md font-medium bg-surface hover:bg-gray-800 transition-all duration-250">
                <Settings className="w-4 h-4" />
                <span className="text-sm">Configure</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Bot Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 sm:p-8 max-w-md w-full border border-gray-800">
            <h3 className="text-xl sm:text-2xl font-bold mb-6">Create New Trading Bot</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Bot Name</label>
                <input type="text" className="input w-full" placeholder="My Trading Bot" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Strategy</label>
                <select className="input w-full">
                  <option>Trend Following</option>
                  <option>Mean Reversion</option>
                  <option>Statistical Arbitrage</option>
                  <option>Options Strategy</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Initial Allocation</label>
                <input type="number" className="input w-full" placeholder="1000" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  // Add bot creation logic here
                }}
                className="btn-primary flex-1"
              >
                Create Bot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}