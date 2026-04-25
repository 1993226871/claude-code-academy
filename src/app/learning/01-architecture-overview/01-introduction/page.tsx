import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle, BookOpen } from "lucide-react";
import { CodeBlock } from "@/components/content/CodeBlock";
import { DiagramBox, ArchitectureLayersDiagram } from "@/components/content/DiagramBox";
import { ProgressBar } from "@/components/ui/ProgressBar";

const lessonData = {
  title: "Introduction to Layered Architecture",
  objectives: [
    "Understand the five core layers of Claude Code",
    "Recognize how each layer interacts with others",
    "Identify the main files responsible for each layer"
  ],
  sourceFile: "E:/BaiduNetdiskDownload/src/src/main.tsx",
};

const architectureLayers = [
  {
    name: "UI Layer",
    color: "border-blue-500 bg-blue-50",
    files: ["screens/", "components/", "hooks/"],
    description: "React-based user interface with Ink for terminal rendering"
  },
  {
    name: "Query Engine Layer",
    color: "border-violet-500 bg-violet-50",
    files: ["QueryEngine.ts", "query.ts"],
    description: "Core message processing and API interaction logic"
  },
  {
    name: "Tool Layer",
    color: "border-emerald-500 bg-emerald-50",
    files: ["Tool.ts", "tools/"],
    description: "40+ built-in tools with unified interface and Zod validation"
  },
  {
    name: "State Management",
    color: "border-amber-500 bg-amber-50",
    files: ["state/AppStateStore.ts"],
    description: "Reactive state using useSyncExternalStore pattern"
  },
  {
    name: "Services Layer",
    color: "border-rose-500 bg-rose-50",
    files: ["services/"],
    description: "External integrations: MCP, API, Analytics, Compact"
  }
];

export default function LessonPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/learning" className="text-secondary hover:text-accent transition-colors">
          Learning
        </Link>
        <span className="mx-2 text-secondary">/</span>
        <Link href="/learning/01-architecture-overview" className="text-secondary hover:text-accent transition-colors">
          Architecture Overview
        </Link>
        <span className="mx-2 text-secondary">/</span>
        <span className="text-foreground">Introduction</span>
      </nav>

      {/* Lesson Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">{lessonData.title}</h1>
        <div className="flex items-center gap-4 mb-4">
          <span className="text-sm text-secondary">Basics</span>
          <span className="text-sm text-secondary">~10 min</span>
        </div>

        {/* Learning Objectives */}
        <div className="bg-surface border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent" />
            Learning Objectives
          </h3>
          <ul className="space-y-2">
            {lessonData.objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Introduction */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">What is Layered Architecture?</h2>
        <p className="text-secondary leading-relaxed mb-4">
          Claude Code follows a <strong>layered architecture</strong> pattern where each layer
          has specific responsibilities and communicates with other layers through well-defined
          interfaces. This makes the codebase modular, maintainable, and testable.
        </p>
        <p className="text-secondary leading-relaxed">
          Think of it like a restaurant: the UI layer is like the front of house (where customers
          interact), the Query Engine is like the kitchen coordinator, tools are like specialized
          chefs, and services are like the suppliers and utilities that keep everything running.
        </p>
      </section>

      {/* Architecture Diagram */}
      <DiagramBox
        title="The Five Layers"
        caption="Claude Code's layered architecture from top to bottom"
      >
        <ArchitectureLayersDiagram />
      </DiagramBox>

      {/* Layer Details */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">The Five Layers</h2>
        <div className="space-y-4">
          {architectureLayers.map((layer, index) => (
            <div
              key={layer.name}
              className={`border-l-4 ${layer.color} rounded-r-lg p-4 bg-surface`}
            >
              <h3 className="font-semibold mb-2">
                {index + 1}. {layer.name}
              </h3>
              <p className="text-sm text-secondary mb-2">{layer.description}</p>
              <code className="text-xs bg-code-bg px-2 py-1 rounded">
                {layer.files.join(", ")}
              </code>
            </div>
          ))}
        </div>
      </section>

      {/* Code Example */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">The Main Entry Point</h2>
        <p className="text-secondary mb-4">
          The application starts in <code className="bg-code-bg px-1.5 py-0.5 rounded">main.tsx</code>.
          Notice how it imports from each layer:
        </p>
        <CodeBlock
          code={`// Main entry point imports from all layers
import { profileCheckpoint, profileReport } from './utils/startupProfiler.js';
import { startMdmRawRead } from './utils/settings/mdm/rawRead.js';
import { init, initializeTelemetryAfterTrust } from './entrypoints/init.js';
import { launchRepl } from './replLauncher.js';
import { fetchBootstrapData } from './services/api/bootstrap.js';
import { getTools } from './tools.js';
import type { AppState } from './state/AppState.js';`}
          filename="main.tsx"
          annotations={[
            { line: 2, text: "Bootstrap utilities for initialization timing" },
            { line: 4, text: "Init module - part of the entrypoints layer" },
            { line: 5, text: "REPL launcher - UI layer component" },
            { line: 6, text: "API service for bootstrap data" },
            { line: 7, text: "Tools getter - part of the tool layer" },
            { line: 8, text: "AppState type - part of state management layer" }
          ]}
        />
      </section>

      {/* Key Takeaways */}
      <section className="mb-8">
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-accent" />
            Key Takeaways
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Claude Code uses 5 main layers: UI, Query Engine, Tools, State, Services</li>
            <li>Each layer has specific responsibilities and well-defined interfaces</li>
            <li>The architecture enables modularity, testing, and maintainability</li>
            <li>main.tsx orchestrates initialization across all layers</li>
          </ul>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-8 border-t border-border">
        <div className="flex items-center gap-4">
          <Link
            href="/learning/01-architecture-overview"
            className="flex items-center gap-2 text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Module Overview
          </Link>
        </div>

        <Link
          href="/learning/01-architecture-overview/02-entry-points"
          className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
        >
          Next Lesson
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return [
    { moduleSlug: "01-architecture-overview", lessonSlug: "01-introduction" }
  ];
}
