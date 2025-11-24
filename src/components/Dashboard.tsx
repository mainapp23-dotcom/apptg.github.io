import { Wallet, TrendingUp, DollarSign, ArrowUpRight, Award, Clock, Info, Zap } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useState, useEffect } from 'react';

const sparklineData = [
  { time: '00:00', value: 1847 },
  { time: '04:00', value: 1869 },
  { time: '08:00', value: 1901 },
  { time: '12:00', value: 1945 },
  { time: '16:00', value: 2003 },
  { time: '20:00', value: 2089 },
  { time: '24:00', value: 2157 },
];

export default function Dashboard() {
  const totalDeposit = 1847.52;
  const currentBalance = 2156.89;
  const earnedProfit = currentBalance - totalDeposit;
  const dailyProfitRate = 7; // 7% daily
  const dailyProfit = totalDeposit * (dailyProfitRate / 100);
  const profitPercentage = ((earnedProfit / totalDeposit) * 100).toFixed(2);
  const [showTooltip, setShowTooltip] = useState(false);
  const [animatedProfit, setAnimatedProfit] = useState(0);

  // Animated counter effect
  useEffect(() => {
    let start = 0;
    const end = dailyProfit;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setAnimatedProfit(end);
        clearInterval(timer);
      } else {
        setAnimatedProfit(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [dailyProfit]);

  return (
    <div className="min-h-screen px-4 pt-4 pb-8 max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
            <span className="text-white">AS</span>
          </div>
          <div>
            <p className="text-slate-500 text-sm">Welcome back</p>
            <p className="text-slate-800">@alexstake</p>
          </div>
        </div>

        <button className="bg-white/70 backdrop-blur-md border border-blue-200/50 px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-100/50 hover:shadow-xl transition-all">
          <Wallet className="w-4 h-4 text-blue-600" />
          <span className="text-blue-600">Connect</span>
        </button>
      </div>

      {/* Main Staking Card */}
      <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 mb-6 shadow-2xl shadow-blue-500/30 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-400/20 rounded-full blur-2xl"></div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-white/90 text-sm">Total Staking Balance</span>
            </div>
            <div className="px-3 py-1 bg-emerald-400/30 backdrop-blur-sm rounded-full">
              <span className="text-white text-xs">Active</span>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-white text-4xl tracking-tight">{currentBalance.toFixed(2)}</span>
              <span className="text-white/70 text-xl">TON</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-300">
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-sm">+{profitPercentage}% Growth</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <p className="text-white/70 text-xs mb-1">Total Deposit</p>
              <p className="text-white text-xl">{totalDeposit.toFixed(2)}</p>
              <p className="text-white/60 text-xs">TON</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <p className="text-white/70 text-xs mb-1">Earned Profit</p>
              <p className="text-emerald-300 text-xl">+{earnedProfit.toFixed(2)}</p>
              <p className="text-white/60 text-xs">TON</p>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Profit Card */}
      <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-2xl p-5 mb-4 shadow-xl shadow-slate-200/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-slate-800">Daily Profit Rate</p>
              <p className="text-slate-500 text-sm">Auto-compound every 24h</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">+{dailyProfitRate}%</p>
            <p className="text-slate-500 text-xs">every 24 hours</p>
          </div>
        </div>

        {/* Daily Profit Display with Glow Effect */}
        <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 rounded-2xl p-5 border border-emerald-200/50 mb-4 relative overflow-hidden">
          {/* Animated Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 animate-pulse"></div>
          
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <span className="text-slate-700">Next 24h Earnings</span>
                <button 
                  className="relative"
                  onMouseEnter={() => setShowTooltip(true)}
                  onMouseLeave={() => setShowTooltip(false)}
                >
                  <Info className="w-4 h-4 text-slate-400 hover:text-blue-600 transition-colors" />
                  {showTooltip && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-slate-900 text-white text-xs rounded-xl p-3 shadow-2xl z-10">
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-slate-900 rotate-45"></div>
                      TON balance increases by 7% every 24 hours automatically. Profits are auto-compounded for maximum growth.
                    </div>
                  )}
                </button>
              </div>
            </div>
            
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-emerald-600 text-4xl tracking-tight">+{animatedProfit.toFixed(4)}</span>
              <span className="text-emerald-600/70 text-2xl">TON</span>
            </div>
            
            <div className="flex items-center gap-2 text-slate-600 text-sm">
              <Clock className="w-4 h-4" />
              <span>From {totalDeposit.toFixed(2)} TON deposit</span>
            </div>
          </div>
        </div>

        {/* Growth Sparkline */}
        <div className="bg-white/50 rounded-xl p-3 border border-slate-200/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600 text-xs">24-Hour Growth Tracker</span>
            <span className="text-emerald-600 text-xs">Live</span>
          </div>
          <ResponsiveContainer width="100%" height={60}>
            <AreaChart data={sparklineData}>
              <defs>
                <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#10b981" 
                strokeWidth={2}
                fill="url(#colorGrowth)" 
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-between text-xs text-slate-500 mt-1">
            <span>Start</span>
            <span className="text-emerald-600">+{dailyProfitRate}% in 24h</span>
            <span>Now</span>
          </div>
        </div>

        {/* Progress Timer */}
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600 text-sm">Next profit cycle</span>
            <span className="text-blue-600 text-sm">8h 24m remaining</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 rounded-full transition-all shadow-lg shadow-emerald-500/50"
              style={{ width: '65%' }}
            ></div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-xl p-4 text-center shadow-lg">
          <DollarSign className="w-6 h-6 text-blue-600 mx-auto mb-2" />
          <p className="text-slate-500 text-xs mb-1">24h Volume</p>
          <p className="text-slate-800">842 TON</p>
        </div>
        <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-xl p-4 text-center shadow-lg">
          <TrendingUp className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
          <p className="text-slate-500 text-xs mb-1">Total Users</p>
          <p className="text-slate-800">12,847</p>
        </div>
        <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-xl p-4 text-center shadow-lg">
          <Award className="w-6 h-6 text-purple-600 mx-auto mb-2" />
          <p className="text-slate-500 text-xs mb-1">Your Rank</p>
          <p className="text-slate-800">#42</p>
        </div>
      </div>
    </div>
  );
}
