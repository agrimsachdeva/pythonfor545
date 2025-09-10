'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Trophy, ArrowRight } from 'lucide-react';
import { useProgress } from '@/components/providers/ProgressProvider';

const tutorials = [
  {
    id: 'python-basics',
    title: 'Python Basics',
    description: 'Learn Python fundamentals including variables, data types, and basic operations',
    lessons: 8,
    estimatedTime: '2 hours',
    points: 100,
    difficulty: 'Beginner',
    color: 'from-blue-500 to-blue-600',
    topics: ['Variables', 'Data Types', 'Operators', 'Input/Output']
  },
  {
    id: 'data-structures',
    title: 'Data Structures',
    description: 'Master Python lists, dictionaries, tuples, and sets with hands-on examples',
    lessons: 12,
    estimatedTime: '3 hours',
    points: 150,
    difficulty: 'Beginner',
    color: 'from-green-500 to-green-600',
    topics: ['Lists', 'Dictionaries', 'Tuples', 'Sets']
  },
  {
    id: 'control-flow',
    title: 'Control Flow',
    description: 'Learn conditional statements, loops, and control flow structures',
    lessons: 10,
    estimatedTime: '2.5 hours',
    points: 125,
    difficulty: 'Beginner',
    color: 'from-purple-500 to-purple-600',
    topics: ['If Statements', 'For Loops', 'While Loops', 'Break/Continue']
  },
  {
    id: 'functions',
    title: 'Functions & Modules',
    description: 'Create reusable code with functions, parameters, and module imports',
    lessons: 9,
    estimatedTime: '2.5 hours',
    points: 130,
    difficulty: 'Intermediate',
    color: 'from-orange-500 to-orange-600',
    topics: ['Function Definition', 'Parameters', 'Return Values', 'Modules']
  },
  {
    id: 'file-handling',
    title: 'File Handling',
    description: 'Read from and write to files, handle different file formats',
    lessons: 7,
    estimatedTime: '2 hours',
    points: 110,
    difficulty: 'Intermediate',
    color: 'from-red-500 to-red-600',
    topics: ['File I/O', 'CSV Files', 'JSON', 'Error Handling']
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization',
    description: 'Create stunning charts and graphs with Python visualization libraries',
    lessons: 15,
    estimatedTime: '4 hours',
    points: 200,
    difficulty: 'Advanced',
    color: 'from-indigo-500 to-indigo-600',
    topics: ['Matplotlib', 'Charts', 'Graphs', 'Data Analysis']
  }
];

export function TutorialOverview() {
  const { state } = useProgress();

  const getTutorialProgress = (tutorialId: string) => {
    if (!state.user) return 0;
    const completedLessons = state.user.completedLessons.filter(lesson => 
      lesson.startsWith(tutorialId)
    ).length;
    const tutorial = tutorials.find(t => t.id === tutorialId);
    return tutorial ? (completedLessons / tutorial.lessons) * 100 : 0;
  };

  const isTutorialCompleted = (tutorialId: string) => {
    return state.user?.completedTutorials.includes(tutorialId) || false;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Python Learning Path
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Follow our structured curriculum designed to take you from beginner to advanced Python programmer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tutorials.map((tutorial, index) => {
            const progress = getTutorialProgress(tutorial.id);
            const completed = isTutorialCompleted(tutorial.id);

            return (
              <motion.div
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${tutorial.color} p-6 text-white`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium opacity-90">{tutorial.difficulty}</span>
                    {completed && <CheckCircle className="w-6 h-6" />}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{tutorial.title}</h3>
                  <p className="text-sm opacity-90">{tutorial.description}</p>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Progress bar */}
                  {progress > 0 && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r ${tutorial.color} h-2 rounded-full transition-all duration-300`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{tutorial.estimatedTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Trophy className="w-4 h-4" />
                      <span>{tutorial.points} pts</span>
                    </div>
                  </div>

                  {/* Topics */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">What you'll learn:</h4>
                    <div className="flex flex-wrap gap-2">
                      {tutorial.topics.map((topic) => (
                        <span 
                          key={topic}
                          className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action button */}
                  <Link
                    href={`/tutorials/${tutorial.id}`}
                    className={`w-full bg-gradient-to-r ${tutorial.color} text-white py-3 px-4 rounded-lg font-semibold text-center flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity`}
                  >
                    <span>{completed ? 'Review' : progress > 0 ? 'Continue' : 'Start'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <Link
            href="/tutorials"
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            <span>View All Tutorials</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
