import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function StateReferencePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/reference" className="text-secondary hover:text-accent transition-colors">
          Reference
        </Link>
        <span className="mx-2 text-secondary">/</span>
        <span className="text-foreground">State</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">State Reference</h1>
        <p className="text-secondary text-lg">
          AppState is the central state container for Claude Code. It holds all
          application state including settings, tasks, MCP clients, and more.
        </p>
      </div>

      {/* AppState Structure */}
      <div className="bg-surface border border-border rounded-lg overflow-hidden mb-8">
        <div className="p-4 border-b border-border bg-background/50">
          <h2 className="font-semibold font-mono">AppState Structure</h2>
        </div>
        <div className="p-4">
          <pre className="text-sm overflow-x-auto">
{`export type AppState = DeepImmutable<{
  // Settings
  settings: SettingsJson;
  mainLoopModel: ModelSetting;

  // Permissions
  toolPermissionContext: ToolPermissionContext;

  // Tasks
  tasks: { [taskId: string]: TaskState };

  // Agents
  agentDefinitions: AgentDefinitionsResult;

  // MCP
  mcp: {
    clients: MCPServerConnection[];
    tools: Tools;
    commands: Command[];
    resources: Record<string, ServerResource[]>;
  };

  // Plugins
  plugins: {
    enabled: string[];
    disabled: string[];
    errors: PluginError[];
  };

  // Speculation (for predictive UI)
  speculation: SpeculationState;

  // ... many more slices
}>`}
          </pre>
        </div>
      </div>

      {/* Key State Slices */}
      <div className="space-y-4 mb-8">
        <h2 className="text-xl font-semibold">Key State Slices</h2>

        <div className="bg-surface border border-border rounded-lg p-4">
          <h3 className="font-medium mb-2">settings</h3>
          <p className="text-sm text-secondary mb-2">
            User configuration including API keys, theme, shortcuts, and preferences.
          </p>
          <code className="text-xs bg-code-bg px-2 py-1 rounded">type: SettingsJson</code>
        </div>

        <div className="bg-surface border border-border rounded-lg p-4">
          <h3 className="font-medium mb-2">tasks</h3>
          <p className="text-sm text-secondary mb-2">
            Active and completed tasks keyed by taskId. Each task has status, output, and metadata.
          </p>
          <code className="text-xs bg-code-bg px-2 py-1 rounded">type: Record&lt;string, TaskState&gt;</code>
        </div>

        <div className="bg-surface border border-border rounded-lg p-4">
          <h3 className="font-medium mb-2">mcp</h3>
          <p className="text-sm text-secondary mb-2">
            MCP server connections, tools, commands, and resources from all connected servers.
          </p>
          <code className="text-xs bg-code-bg px-2 py-1 rounded">type: {`{ clients, tools, commands, resources }`}</code>
        </div>
      </div>

      {/* AppStateStore Pattern */}
      <div className="bg-code-bg rounded-lg p-4 mb-8">
        <h2 className="font-semibold mb-2">AppStateStore Pattern</h2>
        <p className="text-sm text-secondary mb-4">
          AppStateStore uses React&apos;s useSyncExternalStore for reactive state updates.
          Components subscribe to specific slices using selectors.
        </p>
        <pre className="text-sm overflow-x-auto">
{`// Reading state
const tasks = useAppState(state => state.tasks);

// Updating state
setAppState(prev => ({
  ...prev,
  tasks: { ...prev.tasks, [newTaskId]: newTask }
}));

// Subscribing to changes
store.subscribe(listener)`}
        </pre>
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
