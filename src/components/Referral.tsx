import { Copy, Users, Gift, Share2, DollarSign, Check, TrendingUp, Award } from 'lucide-react';
import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const referralData = [
  { name: 'Active Referrals', value: 24, color: '#3b82f6' },
  { name: 'Pending', value: 8, color: '#94a3b8' },
];

const recentReferrals = [
  { username: '@newuser1', deposit: 234.5, reward: 9.38, date: '2 hours ago' },
  { username: '@investor22', deposit: 567.8, reward: 22.71, date: '5 hours ago' },
  { username: '@cryptofan', deposit: 123.4, reward: 4.94, date: '1 day ago' },
  { username: '@tonlover', deposit: 445.2, reward: 17.81, date: '2 days ago' },
  { username: '@stakepro', deposit: 789.6, reward: 31.58, date: '3 days ago' },
];

export default function Referral() {
  const [copied, setCopied] = useState(false);
  const referralLink = 'https://t.me/tonstake_bot?ref=alexstake';
  const totalReferrals = 32;
  const activeReferrals = 24;
  const totalRewards = 892.45;
  const monthlyRewards = 186.42;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen px-4 pt-4 pb-8 max-w-md mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Gift className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-slate-800 text-2xl">Referral Program</h1>
            <p className="text-slate-500 text-sm">Earn 4% commission</p>
          </div>
        </div>
      </div>

      {/* Main Rewards Card */}
      <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600 rounded-3xl p-6 mb-6 shadow-2xl shadow-purple-500/30 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-400/20 rounded-full blur-2xl"></div>
        
        <div className="relative">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <span className="text-white/90">Total Referral Earnings</span>
          </div>

          <div className="mb-6">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-white text-5xl tracking-tight">{totalRewards.toFixed(2)}</span>
              <span className="text-white/70 text-2xl">TON</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-300">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">+{monthlyRewards.toFixed(2)} TON this month</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <Users className="w-5 h-5 text-white/70 mb-2" />
              <p className="text-white/70 text-xs mb-1">Total Referrals</p>
              <p className="text-white text-2xl">{totalReferrals}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <DollarSign className="w-5 h-5 text-white/70 mb-2" />
              <p className="text-white/70 text-xs mb-1">Active Earners</p>
              <p className="text-white text-2xl">{activeReferrals}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Referral Link Card */}
      <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-2xl p-5 mb-6 shadow-xl shadow-slate-200/50">
        <div className="flex items-center gap-2 mb-3">
          <Share2 className="w-5 h-5 text-purple-600" />
          <span className="text-slate-800">Your Referral Link</span>
        </div>
        
        <div className="flex gap-2">
          <div className="flex-1 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200/50 rounded-xl px-4 py-3">
            <p className="text-slate-700 text-sm truncate">{referralLink}</p>
          </div>
          <button
            onClick={handleCopy}
            className={`px-5 rounded-xl transition-all shadow-lg ${
              copied
                ? 'bg-emerald-500 text-white'
                : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white hover:shadow-xl'
            }`}
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-slate-600">Commission Rate</span>
            <span className="text-purple-600">4% per deposit</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Lifetime Earnings</span>
            <span className="text-purple-600">Unlimited</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-xl p-5 shadow-lg">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center mb-3">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-slate-500 text-xs mb-1">Referral Distribution</p>
          <ResponsiveContainer width="100%" height={80}>
            <PieChart>
              <Pie
                data={referralData}
                cx="50%"
                cy="50%"
                innerRadius={20}
                outerRadius={35}
                paddingAngle={5}
                dataKey="value"
              >
                {referralData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-5 shadow-lg text-white">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
            <Gift className="w-5 h-5 text-white" />
          </div>
          <p className="text-white/80 text-xs mb-2">Bonus Reward</p>
          <p className="text-2xl mb-1">+50 TON</p>
          <p className="text-white/70 text-xs">Next 10 referrals</p>
        </div>
      </div>

      {/* Recent Referrals */}
      <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-2xl p-5 mb-6 shadow-xl shadow-slate-200/50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-slate-800">Recent Activity</p>
            <p className="text-slate-500 text-sm">Latest referral deposits</p>
          </div>
        </div>

        <div className="space-y-3">
          {recentReferrals.map((referral, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white text-xs">{referral.username.slice(1, 3).toUpperCase()}</span>
                </div>
                <div>
                  <p className="text-slate-800 text-sm">{referral.username}</p>
                  <p className="text-slate-500 text-xs">{referral.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-emerald-600">+{referral.reward.toFixed(2)}</p>
                <p className="text-slate-500 text-xs">{referral.deposit} TON</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Share Button */}
      <button className="w-full bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 text-white rounded-2xl py-4 shadow-2xl shadow-purple-500/50 hover:shadow-3xl transition-all flex items-center justify-center gap-2">
        <Share2 className="w-5 h-5" />
        <span>Invite Friends & Earn</span>
      </button>

      {/* Info */}
      <div className="mt-4 p-4 bg-blue-50/50 border border-blue-200/30 rounded-xl">
        <p className="text-slate-600 text-xs text-center">
          Earn 4% commission on every deposit made by your referrals. No limits, lifetime rewards!
        </p>
      </div>
    </div>
  );
}
