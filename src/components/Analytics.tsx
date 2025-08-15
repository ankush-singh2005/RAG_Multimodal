import React from 'react';
import { BarChart, TrendingUp, Eye, Clock, Users, Video, Mic, Tag } from 'lucide-react';

interface AnalyticsProps {
  videos: any[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ videos }) => {
  const completedVideos = videos.filter(v => v.status === 'completed');
  
  const stats = [
    {
      label: 'Total Videos',
      value: completedVideos.length.toString(),
      change: '+12%',
      trend: 'up',
      icon: Video,
      color: 'blue'
    },
    {
      label: 'Processing Time',
      value: '2.3s',
      change: '-8%',
      trend: 'down',
      icon: Clock,
      color: 'green'
    },
    {
      label: 'Storage Used',
      value: `${Math.round(completedVideos.reduce((acc, v) => acc + v.size, 0) / 1024 / 1024)}MB`,
      change: '+23%',
      trend: 'up',
      icon: BarChart,
      color: 'purple'
    },
    {
      label: 'Search Queries',
      value: '1,247',
      change: '+45%',
      trend: 'up',
      icon: Eye,
      color: 'orange'
    }
  ];

  const processingStats = [
    { label: 'Key Frames Extracted', value: completedVideos.reduce((acc, v) => acc + (v.keyFrames || 0), 0) },
    { label: 'Audio Transcribed', value: `${Math.round(completedVideos.reduce((acc, v) => acc + (v.transcriptionLength || 0), 0) / 1000)}k chars` },
    { label: 'Objects Detected', value: Math.floor(Math.random() * 500) + 200 },
    { label: 'Scene Tags', value: Math.floor(Math.random() * 100) + 50 }
  ];

  const recentActivity = [
    { action: 'Video processed', target: 'product_demo.mp4', time: '2 minutes ago', type: 'success' },
    { action: 'Search performed', target: 'user interface', time: '5 minutes ago', type: 'info' },
    { action: 'Key frames extracted', target: 'tutorial_001.mp4', time: '8 minutes ago', type: 'success' },
    { action: 'Transcription completed', target: 'presentation.mp4', time: '15 minutes ago', type: 'success' },
    { action: 'Objects detected', target: 'meeting_recording.mp4', time: '1 hour ago', type: 'info' }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      green: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      orange: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${getColorClasses(stat.color)}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  <TrendingUp className={`h-4 w-4 ${stat.trend === 'down' ? 'transform rotate-180' : ''}`} />
                  {stat.change}
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Processing Statistics */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Processing Overview
          </h3>
          
          <div className="space-y-6">
            {processingStats.map((stat, index) => (
              <div key={stat.label}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {stat.label}
                  </span>
                  <span className="text-sm text-gray-900 dark:text-white font-semibold">
                    {stat.value}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(20, Math.min(95, (index + 1) * 25))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg">
                <BarChart className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  System Performance
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Average processing time: 2.3s per video
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Recent Activity
          </h3>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-900 dark:text-white font-medium">
                    {activity.action}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {activity.target}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">
                    {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button className="w-full text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors duration-200">
              View all activity
            </button>
          </div>
        </div>
      </div>

      {/* Usage Insights */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Usage Insights
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="h-8 w-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              94%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Visual Search Accuracy
            </div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mic className="h-8 w-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              97%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Audio Transcription Quality
            </div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="h-8 w-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              89%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Automatic Tagging Precision
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};