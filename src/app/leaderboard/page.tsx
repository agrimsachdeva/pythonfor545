'use client';

import { useState } from 'react';
import { Trophy, Medal, Award, Star, TrendingUp, Clock } from 'lucide-react';
import { useProgress } from '@/components/providers/ProgressProvider';

// Mock leaderboard data
const mockLeaderboard = [
  { id: 1, username: 'PythonMaster', points: 2450, completedTutorials: 6, streak: 15, avatar: '🐍' },
  { id: 2, username: 'CodeNinja', points: 2380, completedTutorials: 6, streak: 12, avatar: '🥷' },
  { id: 3, username: 'DataWizard', points: 2120, completedTutorials: 5, streak: 8, avatar: '🧙‍♂️' },
  { id: 4, username: 'AlgoExpert', points: 1950, completedTutorials: 5, streak: 20, avatar: '🚀' },
  { id: 5, username: 'ByteCrusher', points: 1880, completedTutorials: 4, streak: 6, avatar: '⚡' },
  { id: 6, username: 'ScriptKiddie', points: 1750, completedTutorials: 4, streak: 10, avatar: '👶' },
  { id: 7, username: 'LoopMaster', points: 1650, completedTutorials: 4, streak: 5, avatar: '🔄' },
  { id: 8, username: 'FunctionFan', points: 1580, completedTutorials: 3, streak: 7, avatar: '📦' },
  { id: 9, username: 'VariableVet', points: 1420, completedTutorials: 3, streak: 4, avatar: '📊' },
  { id: 10, username: 'SyntaxSlayer', points: 1350, completedTutorials: 3, streak: 9, avatar: '⚔️' },
];

const achievements = [
  { icon: '🏆', title: 'Python Champion', description: 'Complete all tutorials', rarity: 'Legendary' },
  { icon: '🔥', title: 'Streak Master', description: '30-day learning streak', rarity: 'Epic' },
  { icon: '🎯', title: 'Perfect Score', description: 'Get 100% on 5 tutorials', rarity: 'Rare' },
  { icon: '⚡', title: 'Speed Runner', description: 'Complete tutorial in record time', rarity: 'Epic' },
  { icon: '🧠', title: 'Problem Solver', description: 'Solve 50 coding challenges', rarity: 'Rare' },
  { icon: '👥', title: 'Community Helper', description: 'Help 10 other students', rarity: 'Common' },
];

export default function LeaderboardPage() {
  const { state } = useProgress();
  const [selectedTab, setSelectedTab] = useState<'points' | 'tutorials' | 'streaks'>('points');

  const getSortedLeaderboard = () => {
    switch (selectedTab) {
      case 'tutorials':
        return [...mockLeaderboard].sort((a, b) => b.completedTutorials - a.completedTutorials);
      case 'streaks':
        return [...mockLeaderboard].sort((a, b) => b.streak - a.streak);
      default:
        return mockLeaderboard;
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-gray-600 font-bold">#{rank}</span>;
    }
  };

  const getCurrentUserRank = () => {
    if (!state.user) return null;
    
    // Find user's position in leaderboard (mock calculation)
    const userPoints = state.user.totalPoints;
    const rank = mockLeaderboard.findIndex(user => user.points < userPoints) + 1;
    return rank || mockLeaderboard.length + 1;
  };

  const sortedLeaderboard = getSortedLeaderboard();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Leaderboard</h1>
        <p className="text-gray-600">
          See how you rank against other Python learners in our community
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Leaderboard */}
        <div className="lg:col-span-3">
          {/* Your Position */}
          {state.user && (
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white mb-6">
              <h2 className="text-lg font-semibold mb-4">Your Position</h2>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-2xl">
                    🐍
                  </div>
                  <div>
                    <div className="font-semibold">{state.user.username}</div>
                    <div className="text-blue-100">Rank #{getCurrentUserRank()}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{state.user.totalPoints}</div>
                  <div className="text-blue-100">points</div>
                </div>
              </div>
            </div>
          )}

          {/* Leaderboard Tabs */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="border-b">
              <nav className="flex">
                {[
                  { key: 'points', label: 'Points', icon: Trophy },
                  { key: 'tutorials', label: 'Tutorials', icon: Star },
                  { key: 'streaks', label: 'Streaks', icon: TrendingUp },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setSelectedTab(tab.key as any)}
                    className={`flex items-center space-x-2 px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
                      selectedTab === tab.key
                        ? 'border-blue-500 text-blue-600 bg-blue-50'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Leaderboard List */}
            <div className="divide-y">
              {sortedLeaderboard.map((user, index) => {
                const rank = index + 1;
                const isTopThree = rank <= 3;
                
                return (
                  <div
                    key={user.id}
                    className={`flex items-center justify-between p-4 ${
                      isTopThree ? 'bg-gradient-to-r from-yellow-50 to-yellow-100' : 'hover:bg-gray-50'
                    } transition-colors`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-10">
                        {getRankIcon(rank)}
                      </div>
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                        {user.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{user.username}</div>
                        <div className="text-sm text-gray-500">
                          {user.completedTutorials} tutorials completed
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <div className="font-bold text-gray-900">
                          {selectedTab === 'points' ? user.points : 
                           selectedTab === 'tutorials' ? user.completedTutorials :
                           user.streak}
                        </div>
                        <div className="text-gray-500">
                          {selectedTab === 'points' ? 'points' : 
                           selectedTab === 'tutorials' ? 'tutorials' :
                           'day streak'}
                        </div>
                      </div>
                      
                      {selectedTab === 'points' && (
                        <div className="text-center">
                          <div className="font-bold text-gray-900">{user.streak}</div>
                          <div className="text-gray-500">day streak</div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Community Stats</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Learners</span>
                  <span className="font-semibold">1,247</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Active This Week</span>
                  <span className="font-semibold">892</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tutorials Completed</span>
                  <span className="font-semibold">5,439</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Code Executions</span>
                  <span className="font-semibold">28,901</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Available Achievements</h3>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="text-xl">{achievement.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 text-sm">{achievement.title}</div>
                    <div className="text-xs text-gray-600">{achievement.description}</div>
                    <div className={`text-xs mt-1 ${
                      achievement.rarity === 'Legendary' ? 'text-purple-600' :
                      achievement.rarity === 'Epic' ? 'text-orange-600' :
                      achievement.rarity === 'Rare' ? 'text-blue-600' : 'text-gray-600'
                    }`}>
                      {achievement.rarity}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* This Week's Leaders */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">This Week's Top Performers</h3>
            <div className="space-y-3">
              {mockLeaderboard.slice(0, 3).map((user, index) => (
                <div key={user.id} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm">
                    {user.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">{user.username}</div>
                    <div className="text-xs text-gray-600">+{Math.floor(user.points * 0.1)} this week</div>
                  </div>
                  <div className="text-xs text-gray-500">#{index + 1}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
