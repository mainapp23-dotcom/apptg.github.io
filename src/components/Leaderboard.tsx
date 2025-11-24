import { Trophy, Medal, Crown, TrendingUp, Star } from 'lucide-react';

const leaderboardData = [
  { rank: 1, username: '@cryptoking', deposit: 15847.32, avatar: 'CK', badge: 'gold' },
  { rank: 2, username: '@tonwhale', deposit: 12456.18, avatar: 'TW', badge: 'silver' },
  { rank: 3, username: '@stakemstr', deposit: 10234.67, avatar: 'SM', badge: 'bronze' },
  { rank: 4, username: '@blockchain_pro', deposit: 8956.43, avatar: 'BP', badge: 'top10' },
  { rank: 5, username: '@defi_master', deposit: 7823.91, avatar: 'DM', badge: 'top10' },
  { rank: 6, username: '@ton_investor', deposit: 6754.22, avatar: 'TI', badge: 'top10' },
  { rank: 7, username: '@crypto_bull', deposit: 5987.65, avatar: 'CB', badge: 'top10' },
  { rank: 8, username: '@stake_lord', deposit: 5432.11, avatar: 'SL', badge: 'top10' },
  { rank: 9, username: '@yield_farmer', deposit: 4876.54, avatar: 'YF', badge: 'top10' },
  { rank: 10, username: '@ton_pioneer', deposit: 4321.98, avatar: 'TP', badge: 'top10' },
  { rank: 11, username: '@crypto_sage', deposit: 3987.33, avatar: 'CS', badge: 'top50' },
  { rank: 12, username: '@defi_shark', deposit: 3654.77, avatar: 'DS', badge: 'top50' },
  { rank: 13, username: '@stake_pro', deposit: 3421.55, avatar: 'SP', badge: 'top50' },
  { rank: 14, username: '@ton_trader', deposit: 3198.42, avatar: 'TT', badge: 'top50' },
  { rank: 15, username: '@yield_hunter', deposit: 2987.61, avatar: 'YH', badge: 'top50' },
  { rank: 16, username: '@crypto_wizard', deposit: 2765.89, avatar: 'CW', badge: 'top50' },
  { rank: 17, username: '@blockchain_dev', deposit: 2543.21, avatar: 'BD', badge: 'top50' },
  { rank: 18, username: '@stake_king', deposit: 2387.45, avatar: 'SK', badge: 'top50' },
  { rank: 19, username: '@defi_legend', deposit: 2198.76, avatar: 'DL', badge: 'top50' },
  { rank: 20, username: '@ton_hodler', deposit: 2054.32, avatar: 'TH', badge: 'top50' },
];

export default function Leaderboard() {
  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'gold':
        return 'from-yellow-400 to-amber-500';
      case 'silver':
        return 'from-slate-300 to-slate-400';
      case 'bronze':
        return 'from-orange-400 to-amber-600';
      case 'top10':
        return 'from-blue-400 to-indigo-500';
      default:
        return 'from-slate-200 to-slate-300';
    }
  };

  const getBadgeIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-4 h-4 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-4 h-4 text-slate-400" />;
    if (rank === 3) return <Medal className="w-4 h-4 text-orange-500" />;
    if (rank <= 10) return <Star className="w-4 h-4 text-blue-500" />;
    return null;
  };

  const getRankStyle = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-300/50 shadow-xl shadow-yellow-200/50';
    if (rank === 2) return 'bg-gradient-to-br from-slate-50 to-gray-50 border-slate-300/50 shadow-lg shadow-slate-200/50';
    if (rank === 3) return 'bg-gradient-to-br from-orange-50 to-amber-50 border-orange-300/50 shadow-lg shadow-orange-200/50';
    if (rank <= 10) return 'bg-white/70 backdrop-blur-xl border-blue-200/50 shadow-md';
    return 'bg-white/50 backdrop-blur-xl border-slate-200/30';
  };

  return (
    <div className="min-h-screen px-4 pt-4 pb-8 max-w-md mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-slate-800 text-2xl">Top Depositors</h1>
            <p className="text-slate-500 text-sm">Investor Rankings</p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-2xl p-5 mb-6 shadow-xl shadow-slate-200/50">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-slate-500 text-xs mb-1">Active Users</p>
            <p className="text-slate-800">12,847</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Star className="w-6 h-6 text-white" />
            </div>
            <p className="text-slate-500 text-xs mb-1">Your Rank</p>
            <p className="text-slate-800">#42</p>
          </div>
        </div>
      </div>

      {/* Podium - Top 3 */}
      <div className="mb-6">
        <div className="flex items-end justify-center gap-2 mb-6">
          {/* 2nd Place */}
          <div className="flex-1 text-center">
            <div className="relative inline-block mb-2">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-300 to-slate-400 rounded-2xl flex items-center justify-center shadow-lg mb-2 mx-auto">
                <span className="text-white">TW</span>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-slate-400 rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-white text-xs">2</span>
              </div>
            </div>
            <p className="text-slate-800 text-sm mb-1">@tonwhale</p>
            <p className="text-slate-600 text-xs">12,456 TON</p>
          </div>

          {/* 1st Place */}
          <div className="flex-1 text-center -mt-4">
            <div className="relative inline-block mb-2">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-yellow-500/50 mb-2 mx-auto">
                <span className="text-white">CK</span>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                <Crown className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-slate-800 mb-1">@cryptoking</p>
            <p className="text-amber-600">15,847 TON</p>
          </div>

          {/* 3rd Place */}
          <div className="flex-1 text-center">
            <div className="relative inline-block mb-2">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg mb-2 mx-auto">
                <span className="text-white">SM</span>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center border-2 border-white">
                <span className="text-white text-xs">3</span>
              </div>
            </div>
            <p className="text-slate-800 text-sm mb-1">@stakemstr</p>
            <p className="text-slate-600 text-xs">10,234 TON</p>
          </div>
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="space-y-2">
        {leaderboardData.slice(3).map((user) => (
          <div
            key={user.rank}
            className={`${getRankStyle(user.rank)} border rounded-xl p-4 transition-all hover:scale-[1.02]`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="flex items-center gap-2 min-w-[40px]">
                  <span className={`text-slate-600 ${user.rank <= 10 ? '' : 'text-sm'}`}>
                    #{user.rank}
                  </span>
                  {getBadgeIcon(user.rank)}
                </div>

                <div className={`w-10 h-10 bg-gradient-to-br ${getBadgeColor(user.badge)} rounded-xl flex items-center justify-center shadow-md`}>
                  <span className="text-white text-xs">{user.avatar}</span>
                </div>

                <div className="flex-1">
                  <p className="text-slate-800">{user.username}</p>
                  <p className="text-slate-500 text-xs">Depositor</p>
                </div>
              </div>

              <div className="text-right">
                <p className={`${user.rank <= 10 ? 'text-blue-600' : 'text-slate-700'}`}>
                  {user.deposit.toLocaleString()} 
                </p>
                <p className="text-slate-500 text-xs">TON</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <button className="w-full bg-white/70 backdrop-blur-xl border border-slate-200/50 rounded-xl py-4 mt-4 text-slate-600 hover:bg-white/90 transition-all shadow-md">
        Load More Rankings (80 more)
      </button>
    </div>
  );
}