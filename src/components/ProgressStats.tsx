'use client';

import { useProgress } from '@/components/providers/ProgressProvider';
import { Trophy, Target, Calendar, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export function ProgressStats() {
  const { state } = useProgress();

  if (!state.user) {
    return null;
  }

  const stats = [
    {
      icon: Trophy,
      label: 'Total Points',
      value: state.user.totalPoints.toLocaleString(),
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: Target,
      label: 'Lessons Completed',
      value: state.user.completedLessons.length,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Calendar,
      label: 'Current Streak',
      value: `${state.user.currentStreak} days`,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Award,
      label: 'Achievements',
      value: state.user.achievements.length,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <section className="bg-white py-12 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Progress</h2>
          <p className="text-gray-600">Track your learning journey and celebrate your achievements</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`${stat.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {state.user.achievements.length > 0 && (
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">Recent Achievements</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {state.user.achievements.slice(-3).map((achievement) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg p-4 flex items-center space-x-3 max-w-sm"
                >
                  <div className="text-2xl">{achievement.icon}</div>
                  <div>
                    <div className="font-semibold text-gray-900">{achievement.title}</div>
                    <div className="text-sm text-gray-600">{achievement.description}</div>
                    <div className="text-xs text-yellow-600 font-medium">+{achievement.points} points</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
