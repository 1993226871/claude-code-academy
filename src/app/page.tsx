import Link from "next/link";
import { ArrowRight, BookOpen, Code, Layers, Zap, Shield, GitBranch } from "lucide-react";

const modules = [
  {
    slug: "01-architecture-overview",
    title: "Architecture Overview",
    description: "Understand the layered architecture and design patterns that power Claude Code",
    level: "Basics",
    lessonCount: 3,
    icon: Layers,
    color: "bg-blue-500",
  },
  {
    slug: "02-tool-system",
    title: "The Tool System",
    description: "Deep dive into the 40+ built-in tools and the factory pattern that creates them",
    level: "Intermediate",
    lessonCount: 4,
    icon: Code,
    color: "bg-violet-500",
  },
  {
    slug: "03-query-engine",
    title: "Query Engine",
    description: "Master the async generator pattern that handles API streaming and tool execution",
    level: "Intermediate",
    lessonCount: 3,
    icon: Zap,
    color: "bg-emerald-500",
  },
  {
    slug: "04-state-management",
    title: "State Management",
    description: "Learn how AppStateStore implements reactive state with useSyncExternalStore",
    level: "Intermediate",
    lessonCount: 3,
    icon: Shield,
    color: "bg-amber-500",
  },
  {
    slug: "05-hook-system",
    title: "The Hook System",
    description: "Extend Claude Code with PreToolUse, PostToolUse, and custom hook events",
    level: "Advanced",
    lessonCount: 4,
    icon: GitBranch,
    color: "bg-rose-500",
  },
];

const levelColors: Record<string, string> = {
  Basics: "bg-blue-100 text-blue-700",
  Intermediate: "bg-violet-100 text-violet-700",
  Advanced: "bg-rose-100 text-rose-700",
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-surface to-background py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Learn Claude Code
            <span className="block text-accent mt-2">Architecture</span>
          </h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto mb-8">
            An interactive guide to understanding how Claude Code&apos;s source code is structured.
            From the Tool system to the Query Engine, master the patterns that make it work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/learning/01-architecture-overview"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent/90 transition-colors"
            >
              Start Learning
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/reference"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border font-medium rounded-lg hover:bg-surface transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              View Reference
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-surface border-y border-border">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-accent">7</div>
              <div className="text-sm text-secondary">Modules</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">40+</div>
              <div className="text-sm text-secondary">Tools</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">20+</div>
              <div className="text-sm text-secondary">Lessons</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">5</div>
              <div className="text-sm text-secondary">Design Patterns</div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Learning Path</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <Link
                key={module.slug}
                href={`/learning/${module.slug}`}
                className="group bg-surface rounded-xl border border-border p-6 hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`${module.color} p-3 rounded-lg text-white`}>
                    <module.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold group-hover:text-accent transition-colors">
                        {module.title}
                      </h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${levelColors[module.level]}`}>
                        {module.level}
                      </span>
                    </div>
                    <p className="text-sm text-secondary mb-3">
                      {module.description}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-secondary">
                      <BookOpen className="w-3 h-3" />
                      {module.lessonCount} lessons
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-surface border-y border-border">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">What You&apos;ll Learn</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Code className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Annotated Code Examples</h3>
              <p className="text-sm text-secondary">
                Hover over code lines to see detailed explanations of each component
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Layers className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="font-semibold mb-2">Architecture Diagrams</h3>
              <p className="text-sm text-secondary">
                Interactive visualizations showing how components interact
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold mb-2">Pattern Recognition</h3>
              <p className="text-sm text-secondary">
                Identify Factory, Observer, Generator, and other design patterns
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Ready to Dive In?</h2>
          <p className="text-secondary mb-6">
            Start with the Architecture Overview to understand the big picture,
            then explore specific modules based on your interests.
          </p>
          <Link
            href="/learning/01-architecture-overview"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent/90 transition-colors"
          >
            Begin Your Journey
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
