/**
 * TopPerformersCard.jsx
 * Ranked leaderboard of sales reps by Won revenue.
 */
import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';
import { formatINR } from '../../utils/analyticsHelpers';

const RANK_STYLES = [
  { icon: Trophy, bg: 'bg-amber-100 dark:bg-amber-900/30', iconColor: 'text-amber-500 dark:text-amber-400', badge: 'bg-amber-500' },
  { icon: Medal, bg: 'bg-slate-100 dark:bg-slate-700', iconColor: 'text-slate-500 dark:text-slate-300', badge: 'bg-slate-400' },
  { icon: Award, bg: 'bg-orange-100 dark:bg-orange-900/30', iconColor: 'text-orange-500 dark:text-orange-400', badge: 'bg-orange-400' },
];

const initials = (name) =>
  name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || '?';

const AVATAR_COLORS = [
  'bg-blue-500', 'bg-violet-500', 'bg-emerald-500',
  'bg-rose-500', 'bg-amber-500',
];

const TopPerformersCard = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex items-center justify-center h-72">
        <p className="text-slate-400 dark:text-slate-500 text-sm">No performance data available</p>
      </div>
    );
  }

  const maxRevenue = data[0]?.revenue || 1;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Top Performers</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Ranked by Won revenue</p>
        </div>
        <Trophy className="w-4 h-4 text-amber-400" />
      </div>

      <div className="space-y-3">
        {data.map((rep, index) => {
          const style = RANK_STYLES[index] || RANK_STYLES[2];
          const RankIcon = style.icon;
          const barWidth = maxRevenue > 0 ? Math.round((rep.revenue / maxRevenue) * 100) : 0;

          return (
            <div key={rep.name} className="flex items-center gap-3 group">
              {/* Rank icon */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${index < 3 ? style.bg : 'bg-slate-50 dark:bg-slate-700'}`}>
                {index < 3 ? (
                  <RankIcon className={`w-4 h-4 ${style.iconColor}`} />
                ) : (
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-400">{index + 1}</span>
                )}
              </div>

              {/* Avatar */}
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 ${AVATAR_COLORS[index % AVATAR_COLORS.length]}`}>
                {initials(rep.name)}
              </div>

              {/* Name + Bar */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{rep.name}</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white ml-2 flex-shrink-0">
                    {formatINR(rep.revenue)}
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${index === 0 ? 'bg-amber-400' : 'bg-blue-400'}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{rep.deals} deals · {rep.conversionRate}% conv.</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(TopPerformersCard);
