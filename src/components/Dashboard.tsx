import { TrendingUp, Cpu, DollarSign, Activity } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Portfolio Value', value: '$12,450.00', change: '+12.5%', icon: DollarSign, color: 'text-accent' },
    { label: 'Active Trading Bots', value: '3', change: '+1 this week', icon: Activity, color: 'text-blue-400' },
    { label: 'DeSci Contributions', value: '24.5 hrs', change: '+5.2 hrs', icon: Cpu, color: 'text-purple-400' },
    { label: 'Total Earnings', value: '$1,234.56', change: '+8.3%', icon: TrendingUp, color: 'text-accent' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Section */}
      <div className="glow-card">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Welcome Back!</h2>
        <p className="text-sm sm:text-base text-text-secondary">
          Your AI-powered financial dashboard on Abstract Testnet
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="glow-card group cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-${stat.color}/20 to-transparent flex items-center justify-center group-hover:scale-110 transition-transform duration-250`}>
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
                </div>
              </div>
              <p className="text-xs sm:text-sm text-text-secondary mb-1">{stat.label}</p>
              <p className="text-xl sm:text-2xl font-bold mb-2">{stat.value}</p>
              <p className="text-xs sm:text-sm text-accent">{stat.change}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="glow-card">
        <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Recent Activity</h3>
        <div className="space-y-3 sm:space-y-4">
          {[
            { type: 'Trade', desc: 'AI Bot executed BTC/USDT cycle', time: '2 mins ago', status: 'success' },
            { type: 'DeSci', desc: 'Contributed 2.5 hrs to Protein Folding', time: '1 hour ago', status: 'success' },
            { type: 'Reward', desc: 'Earned $45.20 from trading profits', time: '3 hours ago', status: 'success' },
            { type: 'Bot', desc: 'Activated new Momentum Strategy bot', time: '5 hours ago', status: 'info' },
          ].map((activity, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 bg-bg rounded-md border border-gray-800 hover:border-primary/30 transition-colors space-y-2 sm:space-y-0">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`px-2 py-1 text-xs rounded ${
                    activity.status === 'success' ? 'bg-primary/20 text-accent' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {activity.type}
                  </span>
                  <span className="text-xs sm:text-sm text-text-secondary">{activity.time}</span>
                </div>
                <p className="text-sm sm:text-base">{activity.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}