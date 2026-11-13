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

export default function PythonEditor({ defaultCode = `print("Hello, LeetCode Club!")` }: PythonEditorProps) {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [pyodideReady, setPyodideReady] = useState(false);
  const pyodideRef = useRef<any>(null);

  useEffect(() => {
    if (document.querySelector('script[data-pyodide]')) return;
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
      setOutput((stdout + stderr) || "(no output)");
    } catch (err: any) {
      setOutput("Error:\n" + err.message);
    }
    setRunning(false);
  };

  return (
    <div className="border-2 border-[#0a0a0a]" style={{ boxShadow: "4px 4px 0px #0a0a0a" }}>
      <div className="flex items-center justify-between px-4 py-2 bg-[#0a0a0a]">
        <span className="font-mono text-xs text-[#6b7280]">python</span>
        <button
          onClick={runCode}
          disabled={!pyodideReady || running}
          className="btn-primary text-xs py-1 px-3 disabled:opacity-40"
        >
          {!pyodideReady ? "Loading..." : running ? "Running..." : "▶ Run"}
        </button>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full h-44 p-4 font-mono text-sm bg-[#111827] text-[#e5e7eb] resize-y outline-none leading-relaxed"
        spellCheck={false}
      />
      {output && (
        <div className="border-t-2 border-[#0a0a0a] px-4 py-3 bg-white">
          <p className="font-mono text-[10px] text-[#6b7280] uppercase tracking-wider mb-1.5">Output</p>
          <pre className="font-mono text-sm text-[#0a0a0a] whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  );
}
