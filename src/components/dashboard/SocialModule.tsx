/**
 * Social Media Growth Module
 * 
 * Displays social media metrics and engagement
 */

'use client';

import { SocialMetrics } from '@/lib/data/dashboard-data';

interface SocialModuleProps {
  metrics: SocialMetrics[];
}

const platformColors = {
  Instagram: 'from-pink-500 to-purple-600',
  TikTok: 'from-cyan-500 to-blue-600',
  YouTube: 'from-red-500 to-rose-600',
};

const platformIcons = {
  Instagram: '📸',
  TikTok: '🎵',
  YouTube: '📺',
};

export function SocialModule({ metrics }: SocialModuleProps) {
  const totalFollowers = metrics.reduce((acc, m) => acc + m.followers, 0);
  const avgEngagement = metrics.reduce((acc, m) => acc + m.engagement, 0) / metrics.length;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-xl">
            📱
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Social Media</h3>
            <p className="text-xs text-slate-400">Growth & Engagement</p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500/20 text-pink-400 border border-pink-500/30">
          🚀 Growing
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/30">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Total Reach</p>
          <p className="text-2xl font-bold text-white">{(totalFollowers / 1000).toFixed(1)}K</p>
          <p className="text-xs text-pink-400 mt-1">followers across platforms</p>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/30">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Avg Engagement</p>
          <p className="text-2xl font-bold text-white">{avgEngagement.toFixed(1)}%</p>
          <p className="text-xs text-emerald-400 mt-1">above industry avg</p>
        </div>
      </div>

      {/* Platform Breakdown */}
      <div className="space-y-3 mb-6">
        {metrics.map((platform) => (
          <div 
            key={platform.platform}
            className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/30"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{platformIcons[platform.platform as keyof typeof platformIcons]}</span>
                <span className="font-semibold text-slate-200">{platform.platform}</span>
              </div>
              <span className="text-sm font-bold text-white">{(platform.followers / 1000).toFixed(1)}K</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">{platform.postsThisWeek} posts this week</span>
              <span className="text-pink-400">{platform.engagement}% engagement</span>
            </div>
            {/* Progress bar */}
            <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${platformColors[platform.platform as keyof typeof platformColors]} rounded-full`}
                style={{ width: `${(platform.followers / Math.max(...metrics.map(m => m.followers))) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Top Performing Post */}
      {metrics.some(m => m.topPerformingPost) && (
        <div className="pt-4 border-t border-slate-700/30">
          <h4 className="text-sm font-semibold text-slate-300 mb-3">🔥 Top Performing Content</h4>
          {metrics.filter(m => m.topPerformingPost).map((platform) => (
            <div key={platform.platform} className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/30 mb-2">
              <div className="flex items-center gap-2 mb-2">
                <span>{platformIcons[platform.platform as keyof typeof platformIcons]}</span>
                <span className="text-xs text-slate-500">{platform.platform}</span>
              </div>
              <p className="text-sm text-slate-300 mb-2">{platform.topPerformingPost?.content}</p>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-pink-400">❤️ {platform.topPerformingPost?.likes.toLocaleString()}</span>
                <span className="text-cyan-400">🔄 {platform.topPerformingPost?.shares.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
