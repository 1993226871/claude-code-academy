import Link from "next/link";
import { Play, RefreshCw, Code, Zap, CheckCircle } from "lucide-react";

const exercises = [
  {
    id: "tool-interface",
    title: "Explore the Tool Interface",
    description: "Learn how the Tool interface defines tools with input/output schemas and permission handling",
    difficulty: "Intermediate",
    icon: Code,
    source: "Tool.ts",
  },
  {
    id: "factory-pattern",
    title: "Use the buildTool Factory",
    description: "Practice creating tools with the buildTool factory and understand defaultable keys",
    difficulty: "Intermediate",
    icon: Zap,
    source: "buildTool()",
  },
  {
    id: "state-pattern",
    title: "Implement a Simple Store",
    description: "Create a minimal reactive store pattern similar to AppStateStore",
    difficulty: "Advanced",
    icon: CheckCircle,
    source: "store.ts",
  },
];

const difficultyColors: Record<string, string> = {
  Beginner: "bg-emerald-100 text-emerald-700",
  Intermediate: "bg-amber-100 text-amber-700",
  Advanced: "bg-rose-100 text-rose-700",
};

export default function PlaygroundPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-4">Playground</h1>
        <p className="text-secondary text-lg">
          Practice what you&apos;ve learned with interactive exercises. Each exercise
          includes real code patterns from the Claude Code codebase.
        </p>
      </div>

      {/* Coming Soon Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8">
        <div className="flex items-center gap-3">
          <Zap className="w-5 h-5 text-amber-600" />
          <div>
            <h3 className="font-medium text-amber-800">Interactive Playground Coming Soon</h3>
            <p className="text-sm text-amber-700">
              The interactive code editors are being built. For now, explore the exercises
              and use the code examples from the lessons.
            </p>
          </div>
        </div>
      </div>

      {/* Exercise List */}
      <div className="space-y-4">
        {exercises.map((exercise) => (
          <div
            key={exercise.id}
            className="bg-surface border border-border rounded-lg p-6 hover:border-accent/30 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-accent/10 rounded-lg text-accent">
                <exercise.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-lg font-semibold">{exercise.title}</h2>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColors[exercise.difficulty]}`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <p className="text-secondary mb-4">{exercise.description}</p>
                <div className="flex items-center justify-between">
                  <code className="text-xs bg-code-bg px-2 py-1 rounded">
                    Source: {exercise.source}
                  </code>
                  <button
                    disabled
                    className="flex items-center gap-2 px-4 py-2 bg-accent/50 text-white rounded-lg cursor-not-allowed"
                  >
                    <Play className="w-4 h-4" />
                    Start Exercise
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tips Section */}
      <div className="mt-12">
        <h2 className="text-xl font-bold mb-4">Study Tips</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-surface border border-border rounded-lg p-4">
            <h3 className="font-medium mb-2">Read the Source Code</h3>
            <p className="text-sm text-secondary">
              The best way to understand the architecture is to read the actual source files.
              Each lesson links to the relevant source code.
            </p>
          </div>
          <div className="bg-surface border border-border rounded-lg p-4">
            <h3 className="font-medium mb-2">Try Modifying Examples</h3>
            <p className="text-sm text-secondary">
              Don&apos;t just read the code—modify it! Experimenting helps build intuition
              for how the patterns work.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
