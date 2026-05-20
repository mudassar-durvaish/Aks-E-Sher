"use client";

type AgentStatus = "idle" | "running" | "done" | "error";

interface StatusBadgeProps {
  name: string;
  status: AgentStatus;
  color: "sentinel" | "triangulation" | "strategist";
}

const COLOR_MAP = {
  sentinel: { text: "#f59e0b", bg: "rgba(245,158,11,0.12)", ring: "rgba(245,158,11,0.3)" },
  triangulation: { text: "#22d3ee", bg: "rgba(34,211,238,0.12)", ring: "rgba(34,211,238,0.3)" },
  strategist: { text: "#f97316", bg: "rgba(249,115,22,0.12)", ring: "rgba(249,115,22,0.3)" },
};

const STATUS_ICONS: Record<AgentStatus, string> = {
  idle: "○",
  running: "◌",
  done: "✓",
  error: "✗",
};

export default function StatusBadge({ name, status, color }: StatusBadgeProps) {
  const c = COLOR_MAP[color];
  const isRunning = status === "running";
  const isDone = status === "done";

  return (
    <div
      className="flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[9px] font-medium ring-1 transition-all duration-300"
      style={{
        color: c.text,
        backgroundColor: isDone || isRunning ? c.bg : "transparent",
        ringColor: isDone || isRunning ? c.ring : "rgba(255,255,255,0.05)",
        border: `1px solid ${isDone || isRunning ? c.ring : "rgba(255,255,255,0.06)"}`,
      }}
    >
      <span
        className={isRunning ? "animate-spin" : ""}
        style={{ display: "inline-block", lineHeight: 1 }}
      >
        {STATUS_ICONS[status]}
      </span>
      <span className="uppercase tracking-widest">{name}</span>
    </div>
  );
}
