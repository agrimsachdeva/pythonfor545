'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Editor } from '@monaco-editor/react';

interface PythonInterpreterProps {
  initialCode: string;
  onCodeChange: (code: string) => void;
  onOutputChange: (output: string) => void;
  expectedOutput?: string;
}

declare global {
  interface Window {
    pyodide: any;
  }
}

export function PythonInterpreter({ 
  initialCode, 
  onCodeChange, 
  onOutputChange, 
  expectedOutput 
}: PythonInterpreterProps) {
  const [pyodide, setPyodide] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const outputBuffer = useRef<string[]>([]);

  useEffect(() => {
    const initPyodide = async () => {
      try {
        setIsLoading(true);
        
        // Load Pyodide
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js';
        script.onload = async () => {
          try {
            const pyodideInstance = await (window as any).loadPyodide({
              indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/',
            });
            
            // Redirect stdout to capture print statements
            pyodideInstance.runPython(`
import sys
from io import StringIO

class OutputCapture:
    def __init__(self):
        self.contents = []
    
    def write(self, data):
        self.contents.append(data)
    
    def flush(self):
        pass
    
    def getvalue(self):
        return ''.join(self.contents)

sys.stdout = OutputCapture()
`);
            
            setPyodide(pyodideInstance);
            setIsLoading(false);
          } catch (err) {
            setError('Failed to initialize Python interpreter');
            setIsLoading(false);
          }
        };
        
        script.onerror = () => {
          setError('Failed to load Pyodide');
          setIsLoading(false);
        };
        
        document.head.appendChild(script);
        
        return () => {
          document.head.removeChild(script);
        };
      } catch (err) {
        setError('Failed to initialize Python interpreter');
        setIsLoading(false);
      }
    };

    initPyodide();
  }, []);

  const runCode = async (code: string) => {
    if (!pyodide) return;

    try {
      // Clear previous output
      pyodide.runPython('sys.stdout.contents.clear()');
      
      // Run the user code
      pyodide.runPython(code);
      
      // Get the output
      const output = pyodide.runPython('sys.stdout.getvalue()');
      
      onOutputChange(output);
    } catch (error: any) {
      const errorMessage = error.message || 'An error occurred';
      onOutputChange(`Error: ${errorMessage}`);
    }
  };

  const handleEditorChange = (value: string | undefined) => {
    const newCode = value || '';
    onCodeChange(newCode);
  };

  const handleRunClick = () => {
    runCode(initialCode);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-600">Loading Python interpreter...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 bg-red-50 border border-red-200 rounded">
        <div className="text-center text-red-600">
          <p className="font-semibold">Error loading Python interpreter</p>
          <p className="text-sm">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-96">
      <Editor
        height="100%"
        defaultLanguage="python"
        value={initialCode}
        onChange={handleEditorChange}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          wordWrap: 'on',
        }}
        onMount={(editor, monaco) => {
          // Add keyboard shortcut for running code (Ctrl+Enter or Cmd+Enter)
          editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
            const code = editor.getValue();
            runCode(code);
          });
        }}
      />
    </div>
  );
}
