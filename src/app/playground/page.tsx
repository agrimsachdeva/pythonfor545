'use client';

import { useState } from 'react';
import { PythonInterpreter } from '@/components/PythonInterpreter';
import { Play, Save, Share, Download, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';

const examples = [
  {
    title: 'Hello World',
    code: `print("Hello, World!")
print("Welcome to Python Playground!")`
  },
  {
    title: 'Variables and Math',
    code: `# Variables and basic math
name = "Python"
version = 3.11
pi = 3.14159

print(f"Language: {name}")
print(f"Version: {version}")
print(f"Pi rounded: {round(pi, 2)}")

# Math operations
a = 10
b = 3
print(f"{a} + {b} = {a + b}")
print(f"{a} ** {b} = {a ** b}")`
  },
  {
    title: 'Lists and Loops',
    code: `# Working with lists
fruits = ["apple", "banana", "cherry", "date"]
numbers = [1, 2, 3, 4, 5]

print("Fruits:")
for fruit in fruits:
    print(f"- {fruit}")

print("\\nNumbers squared:")
for num in numbers:
    print(f"{num}² = {num ** 2}")`
  },
  {
    title: 'Functions',
    code: `# Function to calculate factorial
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

# Function to check if number is prime
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

# Test the functions
print("Factorials:")
for i in range(1, 6):
    print(f"{i}! = {factorial(i)}")

print("\\nPrime numbers from 1-20:")
for i in range(1, 21):
    if is_prime(i):
        print(i, end=" ")
print()  # New line`
  },
  {
    title: 'Data Structures',
    code: `# Working with dictionaries and sets
student = {
    "name": "Alice",
    "age": 20,
    "courses": ["Python", "Math", "Physics"]
}

print(f"Student: {student['name']}")
print(f"Age: {student['age']}")
print(f"Courses: {', '.join(student['courses'])}")

# Working with sets
set1 = {1, 2, 3, 4, 5}
set2 = {4, 5, 6, 7, 8}

print(f"\\nSet 1: {set1}")
print(f"Set 2: {set2}")
print(f"Union: {set1 | set2}")
print(f"Intersection: {set1 & set2}")
print(f"Difference: {set1 - set2}")`
  },
  {
    title: 'File-like Operations',
    code: `# Simulating file operations with strings
data = """Name,Age,City
Alice,25,New York
Bob,30,London
Charlie,22,Paris"""

print("Original data:")
print(data)

# Process the data
lines = data.strip().split('\\n')
header = lines[0].split(',')
rows = [line.split(',') for line in lines[1:]]

print(f"\\nHeader: {header}")
print("\\nProcessed data:")
for row in rows:
    person = dict(zip(header, row))
    print(f"{person['Name']} is {person['Age']} years old and lives in {person['City']}")`
  }
];

export default function PlaygroundPage() {
  const [code, setCode] = useState(examples[0].code);
  const [output, setOutput] = useState('');
  const [savedScripts, setSavedScripts] = useState<Array<{name: string, code: string}>>([]);

  const handleSave = () => {
    const name = prompt('Enter a name for your script:');
    if (name && name.trim()) {
      setSavedScripts(prev => [...prev, { name: name.trim(), code }]);
      toast.success('Script saved!');
    }
  };

  const handleLoad = (savedCode: string) => {
    setCode(savedCode);
    toast.success('Script loaded!');
  };

  const handleShare = async () => {
    try {
      const url = `${window.location.origin}/playground?code=${encodeURIComponent(code)}`;
      await navigator.clipboard.writeText(url);
      toast.success('Shareable link copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy link');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'script.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Script downloaded!');
  };

  const resetCode = () => {
    setCode(examples[0].code);
    setOutput('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Python Playground</h1>
        <p className="text-gray-600">
          Experiment with Python code in your browser. Try the examples below or write your own code!
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Sidebar with examples and saved scripts */}
        <div className="xl:col-span-1 space-y-6">
          {/* Examples */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Code Examples</h3>
            <div className="space-y-2">
              {examples.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setCode(example.code)}
                  className="w-full text-left p-3 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors text-sm"
                >
                  {example.title}
                </button>
              ))}
            </div>
          </div>

          {/* Saved Scripts */}
          {savedScripts.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Saved Scripts</h3>
              <div className="space-y-2">
                {savedScripts.map((script, index) => (
                  <button
                    key={index}
                    onClick={() => handleLoad(script.code)}
                    className="w-full text-left p-3 rounded-lg hover:bg-green-50 hover:text-green-700 transition-colors text-sm"
                  >
                    {script.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Actions</h3>
            <div className="space-y-2">
              <button
                onClick={handleSave}
                className="w-full flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                <Save className="w-4 h-4" />
                <span>Save Script</span>
              </button>
              <button
                onClick={handleShare}
                className="w-full flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                <Share className="w-4 h-4" />
                <span>Share Link</span>
              </button>
              <button
                onClick={handleDownload}
                className="w-full flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download .py</span>
              </button>
              <button
                onClick={resetCode}
                className="w-full flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="xl:col-span-3 space-y-6">
          {/* Code Editor */}
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b bg-gray-50">
              <h3 className="font-semibold text-gray-900">Code Editor</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={resetCode}
                  className="flex items-center space-x-1 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <PythonInterpreter
              initialCode={code}
              onCodeChange={setCode}
              onOutputChange={setOutput}
            />
          </div>

          {/* Output */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-4 border-b bg-gray-50">
              <h3 className="font-semibold text-gray-900">Output</h3>
            </div>
            <div className="p-4">
              <pre className="text-sm font-mono bg-gray-900 text-green-400 p-4 rounded min-h-[300px] overflow-auto whitespace-pre-wrap">
                {output || 'Run your code to see the output here...\\n\\nTip: Use Ctrl+Enter (Cmd+Enter on Mac) to run code from the editor!'}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
