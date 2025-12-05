import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function Portfolio() {
  const assets = [
    { symbol: 'ETH', name: 'Ethereum', balance: '2.5', value: '$4,250.00', change: '+5.2%', positive: true },
    { symbol: 'BTC', name: 'Bitcoin', balance: '0.15', value: '$6,450.00', change: '+3.8%', positive: true },
    { symbol: 'USDC', name: 'USD Coin', balance: '1,500', value: '$1,500.00', change: '0.0%', positive: true },
    { symbol: 'MATIC', name: 'Polygon', balance: '850', value: '$250.00', change: '-2.1%', positive: false },
  ];

  const transactions = [
    { type: 'Reward', amount: '+$45.20', asset: 'USDC', time: '2 hours ago', positive: true },
    { type: 'Trade', amount: '-0.05 ETH', asset: 'ETH', time: '5 hours ago', positive: false },
    { type: 'DeSci Reward', amount: '+$12.50', asset: 'USDC', time: '1 day ago', positive: true },
    { type: 'Bot Profit', amount: '+$78.90', asset: 'USDC', time: '2 days ago', positive: true },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Portfolio</h2>
        <p className="text-sm sm:text-base text-text-secondary">
          Track your assets and transaction history
        </p>
      </div>

      {/* Total Value */}
      <div className="glow-card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-glow">
            <Wallet className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-text-secondary">Total Portfolio Value</p>
            <p className="text-2xl sm:text-3xl font-bold">$12,450.00</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
          <span className="text-sm sm:text-base text-accent font-medium">+12.5% this month</span>
        </div>
      </div>

      {/* Assets */}
      <div>
        <h3 className="text-lg sm:text-xl font-bold mb-4">Assets</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {assets.map((asset, index) => (
            <div key={index} className="glow-card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-base sm:text-lg font-bold">{asset.symbol}</span>
                    <span className="text-xs sm:text-sm text-text-secondary">{asset.name}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-text-secondary">{asset.balance} {asset.symbol}</p>
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded ${
                  asset.positive ? 'bg-primary/20 text-accent' : 'bg-error/20 text-error'
                }`}>
                  {asset.positive ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  <span className="text-xs font-medium">{asset.change}</span>
                </div>
              </div>
              <p className="text-lg sm:text-xl font-bold">{asset.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h3 className="text-lg sm:text-xl font-bold mb-4">Recent Transactions</h3>
        <div className="glow-card">
          <div className="space-y-3">
            {transactions.map((tx, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 bg-bg rounded-md border border-gray-800 hover:border-primary/30 transition-colors space-y-2 sm:space-y-0"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs sm:text-sm font-medium">{tx.type}</span>
                    <span className="text-xs text-text-secondary">{tx.time}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-text-secondary">{tx.asset}</p>
                </div>
                <span className={`text-sm sm:text-base font-bold ${
                  tx.positive ? 'text-accent' : 'text-text-secondary'
                }`}>
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Withdraw Button */}
      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
        <button className="btn-primary flex-1">
          Withdraw Funds
        </button>
        <button className="btn-secondary flex-1">
          View All Transactions
        </button>
      </div>
    </div>
  );
}