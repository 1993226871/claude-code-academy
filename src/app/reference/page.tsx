import Link from "next/link";
import { ArrowRight, Code, GitBranch, Database } from "lucide-react";

const referenceSections = [
  {
    title: "Tool Registry",
    description: "Complete reference for all 40+ built-in tools with their schemas and usage examples",
    href: "/reference/tools",
    icon: Code,
    count: 40,
  },
  {
    title: "Hook Reference",
    description: "All hook events, their payloads, and configuration options",
    href: "/reference/hooks",
    icon: GitBranch,
    count: 15,
  },
  {
    title: "State Reference",
    description: "AppState structure and all its properties explained",
    href: "/reference/state",
    icon: Database,
    count: 1,
  },
];

export default function ReferencePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-4">Reference</h1>
        <p className="text-secondary text-lg">
          Complete documentation for Claude Code&apos;s APIs, tools, and hooks.
        </p>
      </div>

      <div className="grid gap-6">
        {referenceSections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="group bg-surface rounded-xl border border-border p-6 hover:border-accent/30 hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent">
                  <section.icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                    {section.title}
                  </h2>
                  <p className="text-secondary">{section.description}</p>
                  <div className="mt-3 text-sm text-secondary">
                    {section.count} {section.count === 1 ? "entry" : "entries"}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-secondary group-hover:text-accent group-hover:translate-x-1 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
