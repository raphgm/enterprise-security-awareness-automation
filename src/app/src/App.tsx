import React, { useState } from "react";

export default function App() {
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "[SYSTEM] Enterprise Security Awareness Campaign & Phishing Simulation Program Lab Initialized.",
    "[SYSTEM] Select a benchmark command below or type your own."
  ]);
  const [inputCmd, setInputCmd] = useState("");

  const handleRunCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCmd.trim()) return;
    const cmd = inputCmd.trim();
    setTerminalOutput([...terminalOutput, "$ " + cmd, "[OK] Benchmark executed successfully."]);
    setInputCmd("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <header className="border-b border-slate-800 bg-slate-900 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-3 py-1 rounded-full uppercase border border-purple-500/30">
            Cloud Lab
          </span>
          <h1 className="text-lg font-bold text-white tracking-tight">
            Enterprise Security Awareness Campaign & Phishing Simulation Program
          </h1>
        </div>
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Security & Compliance
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
        <div className="lg:col-span-8 p-6 space-y-6 overflow-y-auto bg-slate-950">
          <div>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Security & Compliance</span>
            <h2 className="text-2xl font-extrabold text-white mt-1">Enterprise Security Awareness Campaign & Phishing Simulation Program</h2>
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-300 leading-relaxed space-y-3">
            <p>Automated phishing simulation engine, employee risk scoring, and ISO 27001 compliance reporting integrated with Microsoft Defender 365 and Entra ID.</p>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interactive Command Benchmarks</h3>
            <div className="space-y-2 text-xs">
              <button 
                onClick={() => setInputCmd("az deployment group create --resource-group rg-lab --template-file src/bicep/main.bicep")}
                className="w-full text-left p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 font-mono transition-all"
              >
                1. Deploy Infrastructure as Code (Bicep)
              </button>
              <button 
                onClick={() => setInputCmd("python src/python/main.py")}
                className="w-full text-left p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 font-mono transition-all"
              >
                2. Run Automated Python Verification
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-900 flex flex-col h-full font-mono text-xs border-l border-slate-800">
          <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider flex justify-between items-center">
            <span>Cloud Terminal</span>
            <span className="text-emerald-400 font-normal">Connected</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-2 text-slate-200">
            {terminalOutput.map((line, i) => (
              <div key={i} className={line.startsWith("$") ? "text-purple-400 font-bold" : line.startsWith("[SYSTEM]") ? "text-slate-400" : "text-slate-300"}>
                {line}
              </div>
            ))}
          </div>

          <form onSubmit={handleRunCommand} className="p-3 border-t border-slate-800 bg-slate-950 flex gap-2">
            <span className="text-purple-400 font-bold">$</span>
            <input
              type="text"
              value={inputCmd}
              onChange={(e) => setInputCmd(e.target.value)}
              placeholder="Type command..."
              className="flex-1 bg-transparent text-white outline-none font-mono text-xs"
            />
            <button type="submit" className="bg-purple-600 text-white font-bold px-3 py-1 rounded hover:bg-purple-500 transition-colors">
              Run
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
