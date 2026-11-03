"use client";

import { useState, useEffect, useRef } from "react";

declare global {
  interface Window {
    loadPyodide: (config: { indexURL: string }) => Promise<any>;
  }
}

interface PythonEditorProps {
  defaultCode?: string;
}

export default function PythonEditor({ defaultCode = `# Write your solution here\nprint("Hello, LeetCode Club!")` }: PythonEditorProps) {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [pyodideReady, setPyodideReady] = useState(false);
  const pyodideRef = useRef<any>(null);

  useEffect(() => {
    if (document.querySelector('script[data-pyodide]')) {
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.0/full/pyodide.js";
    script.setAttribute("data-pyodide", "true");
    script.onload = async () => {
      const pyodide = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.0/full/",
      });
      pyodideRef.current = pyodide;
      setPyodideReady(true);
    };
    document.head.appendChild(script);
  }, []);

  const runCode = async () => {
    if (!pyodideRef.current || running) return;
    setRunning(true);
    setOutput("");
    try {
      pyodideRef.current.runPython(`
import sys, io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
`);
      await pyodideRef.current.runPythonAsync(code);
      const stdout = pyodideRef.current.runPython("sys.stdout.getvalue()");
      const stderr = pyodideRef.current.runPython("sys.stderr.getvalue()");
      setOutput(stdout + stderr || "(no output)");
    } catch (err: any) {
      setOutput("Error:\n" + err.message);
    }
    setRunning(false);
  };

  return (
    <div className="border-2 border-[#1a1a1a] rounded overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a]">
        <span className="text-[#aaa] text-xs font-mono tracking-wide">PYTHON</span>
        <button
          onClick={runCode}
          disabled={!pyodideReady || running}
          className="text-xs px-3 py-1 bg-[#5a8a3c] text-white rounded font-medium disabled:opacity-40 hover:bg-[#4a7a2c] transition-colors"
        >
          {!pyodideReady ? "Loading Pyodide..." : running ? "Running..." : "▶ Run"}
        </button>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full h-44 p-4 font-mono text-sm bg-[#1e1e1e] text-[#d4d4d4] resize-y outline-none leading-relaxed"
        spellCheck={false}
      />
      {output && (
        <div className="border-t-2 border-[#1a1a1a] p-4 bg-white">
          <p className="text-[10px] text-[#888] font-medium uppercase tracking-wider mb-2">Output</p>
          <pre className="font-mono text-sm whitespace-pre-wrap text-[#1a1a1a]">{output}</pre>
        </div>
      )}
    </div>
  );
}
