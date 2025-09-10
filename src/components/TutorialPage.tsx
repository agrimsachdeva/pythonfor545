'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, RotateCcw, CheckCircle, Trophy, Clock } from 'lucide-react';
import { PythonInterpreter } from './PythonInterpreter';
import { useProgress } from './providers/ProgressProvider';
import toast from 'react-hot-toast';

export interface TutorialLesson {
  id: string;
  title: string;
  description: string;
  content: string;
  code: string;
  expectedOutput: string;
  points: number;
}

interface TutorialPageProps {
  tutorialId: string;
  title: string;
  description: string;
  lessons: TutorialLesson[];
  totalPoints: number;
}

export function TutorialPage({ tutorialId, title, description, lessons, totalPoints }: TutorialPageProps) {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  
  const { state, completeLesson, completeTutorial, unlockAchievement } = useProgress();
  
  const currentLesson = lessons[currentLessonIndex];
  const isLastLesson = currentLessonIndex === lessons.length - 1;
  const isFirstLesson = currentLessonIndex === 0;
  
  useEffect(() => {
    if (currentLesson) {
      setCode(currentLesson.code);
      setOutput('');
    }
  }, [currentLesson]);

  useEffect(() => {
    // Check if user has completed this lesson before
    if (state.user?.completedLessons.includes(currentLesson?.id)) {
      setCompletedLessons(prev => new Set([...prev, currentLesson.id]));
    }
  }, [state.user, currentLesson]);

  const handleRunCode = async (userCode: string) => {
    setIsRunning(true);
    try {
      // The PythonInterpreter component will handle the actual execution
      // This is just for demonstration
      setOutput('Code executed successfully!');
    } catch (error) {
      setOutput(`Error: ${error}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleCodeOutputUpdate = (newOutput: string) => {
    setOutput(newOutput);
    
    // Check if output matches expected output (simplified check)
    if (currentLesson && newOutput.trim() === currentLesson.expectedOutput.trim()) {
      handleLessonComplete();
    }
  };

  const handleLessonComplete = () => {
    if (!currentLesson || completedLessons.has(currentLesson.id)) return;
    
    setCompletedLessons(prev => new Set([...prev, currentLesson.id]));
    completeLesson(currentLesson.id, currentLesson.points);
    
    // Check if this completes the entire tutorial
    const newCompletedCount = completedLessons.size + 1;
    if (newCompletedCount === lessons.length) {
      completeTutorial(tutorialId, totalPoints);
      unlockAchievement({
        id: `${tutorialId}-complete`,
        title: `${title} Master`,
        description: `Completed all lessons in ${title}`,
        icon: '🎓',
        points: 50
      });
    }
    
    // Check for streak achievements
    if (newCompletedCount === Math.floor(lessons.length / 2)) {
      unlockAchievement({
        id: `${tutorialId}-halfway`,
        title: 'Halfway Hero',
        description: 'Completed half of the tutorial lessons',
        icon: '⭐',
        points: 25
      });
    }
  };

  const resetCode = () => {
    setCode(currentLesson.code);
    setOutput('');
  };

  const nextLesson = () => {
    if (!isLastLesson) {
      setCurrentLessonIndex(prev => prev + 1);
    }
  };

  const prevLesson = () => {
    if (!isFirstLesson) {
      setCurrentLessonIndex(prev => prev - 1);
    }
  };

  const progressPercentage = ((completedLessons.size / lessons.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
            <p className="text-gray-600 mt-1">{description}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-1 rounded-full">
              <Trophy className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">
                {Array.from(completedLessons).reduce((acc, lessonId) => {
                  const lesson = lessons.find(l => l.id === lessonId);
                  return acc + (lesson?.points || 0);
                }, 0)} / {totalPoints} points
              </span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{completedLessons.size} / {lessons.length} lessons</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div 
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Content Panel */}
        <div className="space-y-6">
          {/* Lesson Navigation */}
          <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm border">
            <button
              onClick={prevLesson}
              disabled={isFirstLesson}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="text-center">
              <div className="text-sm text-gray-600">Lesson {currentLessonIndex + 1} of {lessons.length}</div>
              <div className="font-semibold text-gray-900">{currentLesson?.title}</div>
            </div>

            <button
              onClick={nextLesson}
              disabled={isLastLesson}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Lesson Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentLesson?.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg p-6 shadow-sm border"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">{currentLesson?.title}</h2>
                {completedLessons.has(currentLesson?.id) && (
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Completed</span>
                  </div>
                )}
              </div>
              
              <p className="text-gray-600 mb-6">{currentLesson?.description}</p>
              
              <div 
                className="prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ 
                  __html: currentLesson?.content
                    .replace(/\n/g, '<br>')
                    .replace(/```python[\s\S]*?```/g, (match) => {
                      const code = match.replace(/```python\n?/, '').replace(/\n?```$/, '');
                      return `<pre><code>${code}</code></pre>`;
                    })
                }}
              />

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Trophy className="w-4 h-4" />
                  <span>{currentLesson?.points} points</span>
                </div>
                
                {currentLesson?.expectedOutput && (
                  <details className="text-sm">
                    <summary className="cursor-pointer text-blue-600 hover:text-blue-700">
                      Expected Output
                    </summary>
                    <pre className="mt-2 bg-gray-100 p-2 rounded text-xs overflow-x-auto">
                      {currentLesson.expectedOutput}
                    </pre>
                  </details>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Code Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b bg-gray-50">
              <h3 className="font-semibold text-gray-900">Python Code Editor</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={resetCode}
                  className="flex items-center space-x-1 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
                <button
                  onClick={() => handleRunCode(code)}
                  disabled={isRunning}
                  className="flex items-center space-x-1 px-4 py-2 rounded bg-green-600 hover:bg-green-700 text-white font-medium disabled:opacity-50 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>{isRunning ? 'Running...' : 'Run Code'}</span>
                </button>
              </div>
            </div>

            <PythonInterpreter
              initialCode={code}
              onCodeChange={setCode}
              onOutputChange={handleCodeOutputUpdate}
              expectedOutput={currentLesson?.expectedOutput}
            />
          </div>

          {/* Output Panel */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-4 border-b bg-gray-50">
              <h3 className="font-semibold text-gray-900">Output</h3>
            </div>
            <div className="p-4">
              <pre className="text-sm font-mono bg-gray-900 text-green-400 p-4 rounded min-h-[200px] overflow-auto">
                {output || 'Run your code to see the output here...'}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
