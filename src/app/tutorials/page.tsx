import Link from 'next/link';
import { ArrowRight, Clock, Trophy, Users } from 'lucide-react';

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
    students: 1250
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
    students: 980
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
    students: 856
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
    students: 642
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
    students: 534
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
    students: 412
  }
];

export default function TutorialsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Python Tutorials</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Master Python programming with our comprehensive, interactive tutorial series. 
          Each tutorial includes hands-on coding exercises and real-time feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {tutorials.map((tutorial) => (
          <div
            key={tutorial.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${tutorial.color} p-6 text-white`}>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-white bg-opacity-20 text-xs font-medium px-2 py-1 rounded-full">
                  {tutorial.difficulty}
                </span>
                <span className="text-sm opacity-90">{tutorial.lessons} lessons</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">{tutorial.title}</h2>
              <p className="opacity-90">{tutorial.description}</p>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <Clock className="w-5 h-5 text-gray-500 mx-auto mb-1" />
                  <div className="text-sm text-gray-600">{tutorial.estimatedTime}</div>
                </div>
                <div className="text-center">
                  <Trophy className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
                  <div className="text-sm text-gray-600">{tutorial.points} points</div>
                </div>
                <div className="text-center">
                  <Users className="w-5 h-5 text-gray-500 mx-auto mb-1" />
                  <div className="text-sm text-gray-600">{tutorial.students} students</div>
                </div>
              </div>

              <Link
                href={`/tutorials/${tutorial.id}`}
                className={`w-full bg-gradient-to-r ${tutorial.color} text-white py-3 px-6 rounded-lg font-semibold text-center flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity`}
              >
                <span>Start Tutorial</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
