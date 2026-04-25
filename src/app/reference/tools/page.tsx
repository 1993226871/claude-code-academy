import Link from "next/link";
import { ArrowLeft, Search, FileText, Terminal, Users, Globe } from "lucide-react";

const tools = [
  // File Tools
  { name: "Read", category: "File", description: "Read file contents", icon: FileText },
  { name: "Write", category: "File", description: "Create or overwrite files", icon: FileText },
  { name: "Edit", category: "File", description: "Make targeted edits to files", icon: FileText },
  { name: "Glob", category: "File", description: "Find files by pattern", icon: FileText },
  { name: "Grep", category: "File", description: "Search file contents", icon: FileText },

  // Shell Tools
  { name: "Bash", category: "Shell", description: "Execute shell commands", icon: Terminal },
  { name: "REPL", category: "Shell", description: "Interactive REPL sessions", icon: Terminal },
  { name: "PowerShell", category: "Shell", description: "PowerShell commands", icon: Terminal },

  // Task Tools
  { name: "TaskCreate", category: "Task", description: "Create a new task", icon: Users },
  { name: "TaskGet", category: "Task", description: "Get task details", icon: Users },
  { name: "TaskList", category: "Task", description: "List all tasks", icon: Users },
  { name: "TaskStop", category: "Task", description: "Stop a running task", icon: Users },

  // Agent Tools
  { name: "Agent", category: "Agent", description: "Spawn a sub-agent", icon: Users },
  { name: "TeamCreate", category: "Agent", description: "Create agent team", icon: Users },
  { name: "TeamDelete", category: "Agent", description: "Delete agent team", icon: Users },

  // External Tools
  { name: "WebSearch", category: "External", description: "Search the web", icon: Globe },
  { name: "WebFetch", category: "External", description: "Fetch web pages", icon: Globe },
];

const categories = ["All", "File", "Shell", "Task", "Agent", "External"];

const categoryColors: Record<string, string> = {
  File: "bg-blue-100 text-blue-700",
  Shell: "bg-emerald-100 text-emerald-700",
  Task: "bg-amber-100 text-amber-700",
  Agent: "bg-violet-100 text-violet-700",
  External: "bg-rose-100 text-rose-700",
};

export default function ToolsReferencePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/reference" className="text-secondary hover:text-accent transition-colors">
          Reference
        </Link>
        <span className="mx-2 text-secondary">/</span>
        <span className="text-foreground">Tools</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Tool Registry</h1>
        <p className="text-secondary text-lg">
          Complete reference for all built-in tools. Each tool has a standardized interface
          with input validation, permission handling, and rich rendering.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
        <input
          type="text"
          placeholder="Search tools..."
          className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
              cat === "All"
                ? "bg-accent text-white"
                : "bg-surface border border-border text-secondary hover:border-accent hover:text-accent"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tool Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <div
            key={tool.name}
            className="bg-surface border border-border rounded-lg p-4 hover:border-accent/30 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <tool.icon className="w-4 h-4 text-secondary" />
                <h3 className="font-mono font-medium">{tool.name}</h3>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[tool.category]}`}>
                {tool.category}
              </span>
            </div>
            <p className="text-sm text-secondary">{tool.description}</p>
          </div>
        ))}
      </div>

      {/* Note */}
      <div className="mt-8 p-4 bg-background rounded-lg border border-border">
        <p className="text-sm text-secondary">
          <strong>Note:</strong> This is a partial list. The full tool registry includes 40+
          tools with complete schema definitions, permission requirements, and usage examples.
          Each tool implements the standardized <code className="bg-code-bg px-1 py-0.5 rounded">Tool</code> interface.
        </p>
      </div>

      {/* Navigation */}
      <div className="mt-8 flex justify-between">
        <Link
          href="/reference"
          className="flex items-center gap-2 text-secondary hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Reference
        </Link>
      </div>
    </div>
  );
}
