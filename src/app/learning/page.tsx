import Link from "next/link";
import { BookOpen, Code, Layers, Zap, Shield, GitBranch, ArrowRight } from "lucide-react";

const modules = [
  {
    slug: "01-architecture-overview",
    title: "Architecture Overview",
    description: "Understand the layered architecture and design patterns that power Claude Code",
    level: "Basics",
    lessonCount: 3,
    icon: Layers,
    color: "bg-blue-500",
    lessons: [
      { slug: "01-introduction", title: "Introduction to Layered Architecture" },
      { slug: "02-entry-points", title: "Application Entry Points" },
      { slug: "03-design-patterns", title: "Key Design Patterns" },
    ],
  },
  {
    slug: "02-tool-system",
    title: "The Tool System",
    description: "Deep dive into the 40+ built-in tools and the factory pattern that creates them",
    level: "Intermediate",
    lessonCount: 4,
    icon: Code,
    color: "bg-violet-500",
    lessons: [
      { slug: "01-tool-interface", title: "The Tool Interface" },
      { slug: "02-buildtool-factory", title: "The buildTool Factory" },
      { slug: "03-tool-categories", title: "Tool Categories" },
      { slug: "04-tool-execution", title: "Tool Execution Flow" },
    ],
  },
  {
    slug: "03-query-engine",
    title: "Query Engine",
    description: "Master the async generator pattern that handles API streaming and tool execution",
    level: "Intermediate",
    lessonCount: 3,
    icon: Zap,
    color: "bg-emerald-500",
    lessons: [
      { slug: "01-queryengine-architecture", title: "QueryEngine Architecture" },
      { slug: "02-async-generator-pattern", title: "Async Generator Pattern" },
      { slug: "03-permission-pipeline", title: "Permission Pipeline" },
    ],
  },
  {
    slug: "04-state-management",
    title: "State Management",
    description: "Learn how AppStateStore implements reactive state with useSyncExternalStore",
    level: "Intermediate",
    lessonCount: 3,
    icon: Shield,
    color: "bg-amber-500",
    lessons: [
      { slug: "01-appstate-structure", title: "AppState Structure" },
      { slug: "02-appstatestore", title: "AppStateStore Implementation" },
      { slug: "03-state-updates", title: "State Update Patterns" },
    ],
  },
  {
    slug: "05-hook-system",
    title: "The Hook System",
    description: "Extend Claude Code with PreToolUse, PostToolUse, and custom hook events",
    level: "Advanced",
    lessonCount: 4,
    icon: GitBranch,
    color: "bg-rose-500",
    lessons: [
      { slug: "01-hook-architecture", title: "Hook Architecture" },
      { slug: "02-pretool-posttool", title: "PreToolUse & PostToolUse" },
      { slug: "03-custom-hooks", title: "Custom Hook Development" },
      { slug: "04-hook-configuration", title: "Hook Configuration" },
    ],
  },
  {
    slug: "06-services-layer",
    title: "Services Layer",
    description: "Explore MCP, API, and Compact services",
    level: "Advanced",
    lessonCount: 3,
    icon: Layers,
    color: "bg-cyan-500",
    lessons: [
      { slug: "01-mcp-service", title: "MCP Service Architecture" },
      { slug: "02-api-service", title: "API Service" },
      { slug: "03-compact-service", title: "Compact Service" },
    ],
  },
  {
    slug: "07-task-system",
    title: "Task System",
    description: "Master the task lifecycle and concurrency model",
    level: "Advanced",
    lessonCount: 3,
    icon: Zap,
    color: "bg-orange-500",
    lessons: [
      { slug: "01-task-types", title: "Task Types" },
      { slug: "02-task-lifecycle", title: "Task Lifecycle" },
      { slug: "03-task-id-generation", title: "Task ID Generation" },
    ],
  },
];

const levelColors: Record<string, string> = {
  Basics: "bg-blue-100 text-blue-700",
  Intermediate: "bg-violet-100 text-violet-700",
  Advanced: "bg-rose-100 text-rose-700",
};

export default function LearningPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-4">Learning Modules</h1>
        <p className="text-secondary text-lg">
          Master Claude Code&apos;s architecture through structured lessons. Start from Basics
          and progress to Advanced topics.
        </p>
      </div>

      <div className="space-y-8">
        {modules.map((module, moduleIndex) => (
          <div
            key={module.slug}
            className="bg-surface rounded-xl border border-border overflow-hidden"
          >
            {/* Module Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-start gap-4">
                <div className={`${module.color} p-3 rounded-lg text-white flex-shrink-0`}>
                  <module.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-secondary">Module {moduleIndex + 1}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${levelColors[module.level]}`}>
                      {module.level}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold mb-2">{module.title}</h2>
                  <p className="text-secondary text-sm">{module.description}</p>
                </div>
              </div>
            </div>

            {/* Lessons List */}
            <div className="divide-y divide-border">
              {module.lessons.map((lesson, lessonIndex) => (
                <Link
                  key={lesson.slug}
                  href={`/learning/${module.slug}/${lesson.slug}`}
                  className="flex items-center justify-between p-4 hover:bg-background transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-sm font-medium text-secondary group-hover:bg-accent group-hover:text-white transition-colors">
                      {lessonIndex + 1}
                    </div>
                    <span className="font-medium">{lesson.title}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-secondary group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
