"use client";

import dynamic from "next/dynamic";
import { useState, useCallback } from "react";
import AgentTerminal from "@/components/AgentTerminal";
import StatusBadge from "@/components/StatusBadge";
import { useAgentStream } from "@/lib/useAgentStream";

// Leaflet requires browser APIs — must be loaded client-side only
const CrisisMap = dynamic(() => import("@/components/CrisisMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-[#0d1117]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#6366f1] border-t-transparent" />
        <span className="font-mono text-xs text-[#64748b]">Loading map…</span>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const { logs, agentStatuses, mapData, isRunning, isDone, startAnalysis, reset } =
    useAgentStream();

  const handleAnalyze = useCallback(() => {
    reset();
    startAnalysis();
  }, [startAnalysis, reset]);

  const alertLevel = agentStatuses.Strategist === "done" ? "CRITICAL" : null;

  return (
    <main className="flex h-screen flex-col overflow-hidden bg-[#0a0a0f]">
      {/* ── Header ── */}
      <header className="flex-none border-b border-white/[0.06] bg-[#0a0a0f]/90 px-4 py-2 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-sans text-sm font-bold tracking-widest text-white">
              AKS-E-SHEHR{" "}
              <span className="text-[#6366f1]">//</span>{" "}
              <span className="font-normal text-[#94a3b8]">اکس-ے-شہر</span>
            </h1>
            <p className="font-mono text-[10px] text-[#475569]">
              CRISIS INTELLIGENCE & RESPONSE ORCHESTRATOR · LAHORE
            </p>
          </div>

          <div className="flex items-center gap-2">
            {alertLevel && (
              <span className="animate-pulse rounded-sm bg-[#ef4444]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#ef4444] ring-1 ring-[#ef4444]/40">
                ⚠ {alertLevel}
              </span>
            )}
            <button
              id="btn-analyze"
              onClick={handleAnalyze}
              disabled={isRunning}
              className={`relative overflow-hidden rounded px-4 py-1.5 font-mono text-xs font-bold tracking-wider transition-all duration-200 ${
                isRunning
                  ? "cursor-not-allowed bg-[#1e293b] text-[#475569]"
                  : "bg-[#6366f1] text-white hover:bg-[#4f46e5] active:scale-95 glow-accent"
              }`}
            >
              {isRunning ? (
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 animate-spin rounded-full border border-[#475569] border-t-transparent" />
                  ANALYZING…
                </span>
              ) : isDone ? (
                "RE-ANALYZE"
              ) : (
                "▶ ANALYZE CRISIS"
              )}
            </button>
          </div>
        </div>

        {/* Agent status bar */}
        <div className="mt-2 flex gap-2">
          <StatusBadge name="Sentinel" status={agentStatuses.Sentinel} color="sentinel" />
          <StatusBadge name="Triangulation" status={agentStatuses.Triangulation} color="triangulation" />
          <StatusBadge name="Strategist" status={agentStatuses.Strategist} color="strategist" />
        </div>
      </header>

      {/* ── Map (top half) ── */}
      <section className="relative flex-[5] overflow-hidden border-b border-white/[0.06]">
        <CrisisMap mapData={mapData} />

        {/* Overlay label */}
        <div className="pointer-events-none absolute left-3 top-3 z-[1000]">
          <div className="rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-[#64748b] backdrop-blur-sm ring-1 ring-white/5">
            📍 LAHORE · 31.5204° N, 74.3587° E
          </div>
        </div>

        {mapData && (
          <div className="pointer-events-none absolute bottom-3 right-3 z-[1000] flex flex-col gap-1">
            <div className="flex items-center gap-1.5 rounded bg-black/70 px-2 py-1 font-mono text-[10px] ring-1 ring-white/5">
              <span className="inline-block h-2 w-2 rounded-sm bg-[#ef4444]/80" />
              <span className="text-[#ef4444]">FLOOD ZONE</span>
            </div>
            <div className="flex items-center gap-1.5 rounded bg-black/70 px-2 py-1 font-mono text-[10px] ring-1 ring-white/5">
              <span className="inline-block h-2 w-2 rounded-sm bg-[#22c55e]/80" />
              <span className="text-[#22c55e]">REROUTE ACTIVE</span>
            </div>
          </div>
        )}
      </section>

      {/* ── Terminal (bottom half) ── */}
      <section className="flex-[4] overflow-hidden">
        <AgentTerminal logs={logs} isRunning={isRunning} isDone={isDone} />
      </section>
    </main>
  );
}
