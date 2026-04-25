"use client";

import { ReactNode } from "react";

interface DiagramBoxProps {
  children: ReactNode;
  title?: string;
  caption?: string;
}

export function DiagramBox({ children, title, caption }: DiagramBoxProps) {
  return (
    <div className="my-6">
      {title && (
        <h4 className="text-sm font-semibold text-secondary mb-3">{title}</h4>
      )}
      <div className="bg-surface border border-border rounded-xl p-6 overflow-x-auto">
        {children}
      </div>
      {caption && (
        <p className="text-xs text-secondary mt-2 text-center">{caption}</p>
      )}
    </div>
  );
}

// Architecture Layer Diagram Component
export function ArchitectureLayersDiagram() {
  return (
    <svg viewBox="0 0 600 400" className="w-full h-auto max-w-2xl mx-auto">
      {/* Layer backgrounds */}
      <rect x="50" y="20" width="500" height="60" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <rect x="50" y="100" width="500" height="60" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
      <rect x="50" y="180" width="500" height="60" rx="8" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
      <rect x="50" y="260" width="500" height="60" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <rect x="50" y="340" width="500" height="60" rx="8" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />

      {/* Layer labels */}
      <text x="70" y="55" fontSize="14" fontWeight="600" fill="#1E40AF">UI Layer</text>
      <text x="180" y="55" fontSize="12" fill="#3B82F6">screens/, components/, hooks/</text>

      <text x="70" y="135" fontSize="14" fontWeight="600" fill="#5B21B6">Query Engine Layer</text>
      <text x="230" y="135" fontSize="12" fill="#7C3AED">query.ts, QueryEngine.ts</text>

      <text x="70" y="215" fontSize="14" fontWeight="600" fill="#047857">Tool Layer</text>
      <text x="170" y="215" fontSize="12" fill="#059669">Tool.ts, tools/</text>

      <text x="70" y="295" fontSize="14" fontWeight="600" fill="#92400E">State Management</text>
      <text x="240" y="295" fontSize="12" fill="#D97706">AppStateStore.ts</text>

      <text x="70" y="375" fontSize="14" fontWeight="600" fill="#9D174D">Services Layer</text>
      <text x="200" y="375" fontSize="12" fill="#DB2777">MCP, API, Analytics, Compact</text>

      {/* Connection arrows */}
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#6B7280" />
        </marker>
      </defs>

      <line x1="300" y1="80" x2="300" y2="100" stroke="#6B7280" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <line x1="300" y1="160" x2="300" y2="180" stroke="#6B7280" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <line x1="300" y1="240" x2="300" y2="260" stroke="#6B7280" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <line x1="300" y1="320" x2="300" y2="340" stroke="#6B7280" strokeWidth="2" markerEnd="url(#arrowhead)" />
    </svg>
  );
}

// Tool Execution Flow Diagram
export function ToolExecutionFlowDiagram() {
  return (
    <svg viewBox="0 0 600 300" className="w-full h-auto max-w-2xl mx-auto">
      {/* Nodes */}
      <rect x="200" y="20" width="200" height="50" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <text x="300" y="50" textAnchor="middle" fontSize="12" fontWeight="500" fill="#1E40AF">Query Loop</text>

      <rect x="200" y="100" width="200" height="50" rx="8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
      <text x="300" y="130" textAnchor="middle" fontSize="12" fontWeight="500" fill="#5B21B6">callModel (streaming)</text>

      <rect x="200" y="180" width="200" height="50" rx="8" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
      <text x="300" y="210" textAnchor="middle" fontSize="12" fontWeight="500" fill="#047857">StreamingToolExecutor</text>

      <rect x="50" y="260" width="150" height="40" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <text x="125" y="285" textAnchor="middle" fontSize="11" fill="#92400E">Tool.call()</text>

      <rect x="400" y="260" width="150" height="40" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <text x="475" y="285" textAnchor="middle" fontSize="11" fill="#92400E">Tool.render*()</text>

      {/* Arrows */}
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#6B7280" />
        </marker>
      </defs>

      <line x1="300" y1="70" x2="300" y2="100" stroke="#6B7280" strokeWidth="2" markerEnd="url(#arrow)" />
      <line x1="300" y1="150" x2="300" y2="180" stroke="#6B7280" strokeWidth="2" markerEnd="url(#arrow)" />
      <line x1="250" y1="230" x2="150" y2="260" stroke="#6B7280" strokeWidth="2" markerEnd="url(#arrow)" />
      <line x1="350" y1="230" x2="450" y2="260" stroke="#6B7280" strokeWidth="2" markerEnd="url(#arrow)" />
    </svg>
  );
}
