import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronRight } from "lucide-react";

const hooks = [
  {
    name: "PreToolUse",
    description: "Fires before a tool is executed. Can modify input or deny the tool call.",
    when: "Before each tool execution",
    payload: ["toolName", "input", "context", "toolUseID"],
  },
  {
    name: "PostToolUse",
    description: "Fires after a tool completes successfully.",
    when: "After successful tool execution",
    payload: ["toolName", "input", "result", "toolUseID"],
  },
  {
    name: "PostToolUseFailure",
    description: "Fires when a tool execution fails.",
    when: "After failed tool execution",
    payload: ["toolName", "input", "error", "toolUseID"],
  },
  {
    name: "UserPromptSubmit",
    description: "Fires when the user submits a message.",
    when: "Before message processing begins",
    payload: ["userMessage"],
  },
  {
    name: "PermissionRequest",
    description: "Fires when a permission check is needed.",
    when: "Before showing permission dialog",
    payload: ["toolName", "input", "reason"],
  },
  {
    name: "PermissionDenied",
    description: "Fires when the user denies a permission request.",
    when: "After user denies permission",
    payload: ["toolName", "input"],
  },
  {
    name: "SessionStart",
    description: "Fires when a new session begins.",
    when: "On session initialization",
    payload: ["sessionId", "initialState"],
  },
  {
    name: "SessionEnd",
    description: "Fires when a session ends.",
    when: "On session cleanup",
    payload: ["sessionId", "reason"],
  },
  {
    name: "SubagentStart",
    description: "Fires when a sub-agent is spawned.",
    when: "After agent creation",
    payload: ["agentId", "agentType", "parentId"],
  },
  {
    name: "SubagentStop",
    description: "Fires when a sub-agent completes.",
    when: "After agent finishes",
    payload: ["agentId", "exitCode", "duration"],
  },
];

export default function HooksReferencePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/reference" className="text-secondary hover:text-accent transition-colors">
          Reference
        </Link>
        <span className="mx-2 text-secondary">/</span>
        <span className="text-foreground">Hooks</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Hook Reference</h1>
        <p className="text-secondary text-lg">
          Hooks allow you to extend and customize Claude Code&apos;s behavior at key points
          in its execution. Each hook receives a context and can return modifications
          or control signals.
        </p>
      </div>

      {/* Hook List */}
      <div className="space-y-4">
        {hooks.map((hook) => (
          <details
            key={hook.name}
            className="group bg-surface border border-border rounded-lg overflow-hidden"
          >
            <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-background transition-colors list-none">
              <div className="flex items-center gap-3">
                <ChevronDown className="w-4 h-4 text-secondary group-open:rotate-0 rotate-[-90deg] transition-transform" />
                <h3 className="font-mono font-medium">{hook.name}</h3>
              </div>
              <span className="text-xs text-secondary">{hook.when}</span>
            </summary>
            <div className="px-4 pb-4 border-t border-border">
              <p className="text-secondary mt-4 mb-4">{hook.description}</p>
              <div>
                <h4 className="text-sm font-medium mb-2">Payload</h4>
                <div className="flex flex-wrap gap-2">
                  {hook.payload.map((field) => (
                    <code
                      key={field}
                      className="bg-code-bg px-2 py-1 rounded text-sm font-mono"
                    >
                      {field}
                    </code>
                  ))}
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>

      {/* Configuration Example */}
      <div className="mt-8 p-4 bg-code-bg rounded-lg border border-border">
        <h3 className="font-medium mb-2">Example Hook Configuration</h3>
        <pre className="text-sm overflow-x-auto">
{`{
  "hooks": {
    "PreToolUse": [
      {
        "name": "log-tool-calls",
        "if": "tool_name contains \"Write\"",
        "run": "echo 'Tool being called: {tool_name}'"
      }
    ]
  }
}`}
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
