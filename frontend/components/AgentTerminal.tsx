"use client";

import { useEffect, useRef } from "react";
import type { LogEntry } from "@/lib/useAgentStream";

interface AgentTerminalProps {
  logs: LogEntry[];
  isRunning: boolean;
  isDone: boolean;
}

const AGENT_COLORS: Record<string, string> = {
  Sentinel: "#f59e0b",
  Triangulation: "#22d3ee",
  Strategist: "#f97316",
};

const AGENT_PREFIX: Record<string, string> = {
  Sentinel: "SEN",
  Triangulation: "TRI",
  Strategist: "STR",
};

const TYPE_COLORS: Record<string, string> = {
  pipeline_start: "#6366f1",
  agent_start: "#94a3b8",
  agent_log: "",
  agent_complete: "#22c55e",
  pipeline_complete: "#22c55e",
  stream_end: "#64748b",
};

function formatTimestamp(): string {
  return new Date().toLocaleTimeString("en-PK", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function AgentTerminal({ logs, isRunning, isDone }: AgentTerminalProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="scanlines relative flex h-full flex-col bg-[#0d1117]">
      {/* Terminal header bar */}
      <div className="flex flex-none items-center justify-between border-b border-white/[0.06] px-3 py-1.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]/70" />
          </div>
          <span className="font-mono text-[10px] text-[#475569]">
            CRISIS INTELLIGENCE TERMINAL — AGENT REASONING LOG
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#334155]">
          {logs.length} lines
        </span>
      </div>

      {/* Log output */}
      <div className="relative z-10 flex-1 overflow-y-auto px-3 py-2 font-mono text-[11px] leading-relaxed">
        {logs.length === 0 && !isRunning && (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
            <span className="text-2xl">🏙️</span>
            <p className="text-[#475569]">
              Press{" "}
              <span className="rounded bg-white/5 px-1 text-[#6366f1]">▶ ANALYZE CRISIS</span>{" "}
              to initiate the agent pipeline.
            </p>
            <p className="text-[10px] text-[#334155]">
              Scenario: Johar Town Urban Flood · Lahore · 2026
            </p>
          </div>
        )}

        {logs.map((log, i) => {
          const agentColor = log.agent ? AGENT_COLORS[log.agent] : null;
          const typeColor = TYPE_COLORS[log.type] ?? "#e2e8f0";
          const prefix = log.agent ? AGENT_PREFIX[log.agent] ?? log.agent.slice(0, 3).toUpperCase() : "SYS";
          const lineColor = agentColor || typeColor;

          return (
            <div
              key={i}
              className="terminal-line flex gap-2 py-[1px]"
              style={{ animationDelay: `${0}ms` }}
            >
              <span className="flex-none text-[#334155]">{log.ts}</span>
              <span
                className="flex-none font-bold"
                style={{ color: agentColor ?? "#6366f1", minWidth: "2.8rem" }}
              >
                [{prefix}]
              </span>
              <span style={{ color: lineColor }}>{log.message}</span>
            </div>
          );
        })}

        {isRunning && (
          <div className="flex items-center gap-2 py-[1px] text-[#64748b]">
            <span className="text-[#334155]">{formatTimestamp()}</span>
            <span className="font-bold text-[#6366f1]">[SYS]</span>
            <span>
              Processing
              <span className="animate-pulse">...</span>
              <span
                className="ml-0.5 inline-block w-2 border-r-2 border-[#6366f1]"
                style={{ animation: "blink 1s step-end infinite" }}
              >
                &nbsp;
              </span>
            </span>
          </div>
        )}

        {isDone && logs.length > 0 && (
          <div className="mt-2 rounded border border-[#22c55e]/20 bg-[#22c55e]/5 px-3 py-2 text-center">
            <span className="text-[#22c55e]">
              ✓ PIPELINE COMPLETE — CRISIS RESPONSE DEPLOYED
            </span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
