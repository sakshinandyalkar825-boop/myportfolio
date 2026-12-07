import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, Trash2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function TerminalWidget() {
  const { terminalCommands } = portfolioData;

  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { cmd: 'whoami', output: terminalCommands['whoami'] },
    { cmd: 'status', output: "⚡ MCA Student & Web Developer ready to build scalable web applications. Type 'help' to explore." },
  ]);

  const outputEndRef = useRef(null);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const response =
      terminalCommands[trimmed] ||
      `Command '${trimmed}' not recognized. Type 'help' for available commands.`;

    setHistory((prev) => [...prev, { cmd: trimmed, output: response }]);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    }
  };

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const quickPills = ['skills', 'projects', 'education', 'hire-me', 'help'];

  return (
    <div className="terminal-widget">
      {/* Terminal Window Header */}
      <div className="terminal-header">
        <div className="terminal-dots">
          <span className="dot dot-red"></span>
          <span className="dot dot-yellow"></span>
          <span className="dot dot-green"></span>
        </div>
        <div className="terminal-title">
          <TerminalIcon size={13} />
          <span>sakshi@developer: ~</span>
        </div>
        <button
          className="terminal-clear-btn"
          onClick={() => setHistory([])}
          title="Clear Terminal"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Terminal Output Area */}
      <div className="terminal-body">
        <div className="terminal-welcome">
          Welcome to Sakshi's interactive dev environment. Click presets or type below.
        </div>

        {history.map((item, idx) => (
          <div className="terminal-log" key={idx}>
            <div className="terminal-prompt-line">
              <span className="terminal-prompt">sakshi $</span>
              <span className="terminal-executed-cmd">{item.cmd}</span>
            </div>
            <div className="terminal-output">{item.output}</div>
          </div>
        ))}

        <div ref={outputEndRef} />
      </div>

      {/* Quick Clickable Command Pills */}
      <div className="terminal-pills">
        <span className="pills-label">
          <Sparkles size={12} /> Quick run:
        </span>
        {quickPills.map((pill) => (
          <button
            key={pill}
            className="terminal-pill-btn"
            onClick={() => executeCommand(pill)}
          >
            {pill}
          </button>
        ))}
      </div>

      {/* Input Line */}
      <div className="terminal-input-bar">
        <span className="terminal-prompt">sakshi $</span>
        <input
          type="text"
          className="terminal-input"
          placeholder="type a command... (e.g. skills, contact)"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="terminal-send-btn"
          onClick={() => executeCommand(inputVal)}
          title="Run Command"
        >
          <CornerDownLeft size={14} />
        </button>
      </div>
    </div>
  );
}
