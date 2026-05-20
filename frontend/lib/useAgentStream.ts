"use client";

import { useState, useCallback, useRef } from "react";

export type AgentStatus = "idle" | "running" | "done" | "error";

export interface MapData {
  flood_zone_coords: number[][];
  reroute_path: number[][];
  crisis_center: number[];
  dispatch_point: number[];
}

export interface LogEntry {
  ts: string;
  type: string;
  agent?: string;
  message: string;
}

interface AgentStatuses {
  Sentinel: AgentStatus;
  Triangulation: AgentStatus;
  Strategist: AgentStatus;
}

function now(): string {
  return new Date().toLocaleTimeString("en-PK", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function useAgentStream() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [mapData, setMapData] = useState<MapData | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [agentStatuses, setAgentStatuses] = useState<AgentStatuses>({
    Sentinel: "idle",
    Triangulation: "idle",
    Strategist: "idle",
  });
  const esRef = useRef<EventSource | null>(null);

  const addLog = useCallback((entry: LogEntry) => {
    setLogs((prev) => [...prev, entry]);
  }, []);

  const startAnalysis = useCallback(() => {
    if (esRef.current) {
      esRef.current.close();
    }

    setIsRunning(true);
    setIsDone(false);

    const es = new EventSource("http://localhost:8000/api/analyze");
    esRef.current = es;

    es.onmessage = (e: MessageEvent) => {
      try {
        const event = JSON.parse(e.data as string);
        const entry: LogEntry = {
          ts: now(),
          type: event.type,
          agent: event.agent,
          message: event.message ?? "",
        };

        addLog(entry);

        // Handle agent state transitions
        if (event.type === "agent_start" && event.agent) {
          setAgentStatuses((prev) => ({
            ...prev,
            [event.agent]: "running",
          }));
        }

        if (event.type === "agent_complete" && event.agent) {
          setAgentStatuses((prev) => ({
            ...prev,
            [event.agent]: "done",
          }));

          // Extract map data when Strategist finishes
          if (event.agent === "Strategist" && event.data?.map_data) {
            setMapData(event.data.map_data as MapData);
          }
        }

        if (event.type === "stream_end" || event.type === "pipeline_complete") {
          setIsRunning(false);
          setIsDone(true);
          es.close();
          esRef.current = null;
        }
      } catch {
        // ignore parse errors
      }
    };

    es.onerror = () => {
      addLog({
        ts: now(),
        type: "error",
        message: "⚠ Connection to backend lost. Is FastAPI running on port 8000?",
      });
      setIsRunning(false);
      es.close();
      esRef.current = null;
    };
  }, [addLog]);

  const reset = useCallback(() => {
    esRef.current?.close();
    esRef.current = null;
    setLogs([]);
    setMapData(null);
    setIsRunning(false);
    setIsDone(false);
    setAgentStatuses({ Sentinel: "idle", Triangulation: "idle", Strategist: "idle" });
  }, []);

  return { logs, mapData, isRunning, isDone, agentStatuses, startAnalysis, reset };
}
