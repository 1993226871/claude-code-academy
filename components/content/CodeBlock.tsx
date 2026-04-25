"use client";

import { useState } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import { Copy, Check } from "lucide-react";

interface Annotation {
  line: number;
  text: string;
}

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  annotations?: Annotation[];
  showLineNumbers?: boolean;
}

export function CodeBlock({
  code,
  language = "typescript",
  filename,
  annotations = [],
  showLineNumbers = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [hoveredLine, setHoveredLine] = useState<number | null>(null);

  const highlighted = Prism.highlight(
    code,
    Prism.languages[language] || Prism.languages.javascript,
    language
  );

  const lines = code.split("\n");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getAnnotation = (lineNum: number) => {
    return annotations.find((a) => a.line === lineNum);
  };

  return (
    <div className="relative group rounded-lg overflow-hidden border border-border bg-code-bg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-surface border-b border-border">
        {filename ? (
          <span className="text-xs font-mono text-secondary">{filename}</span>
        ) : (
          <span className="text-xs text-secondary uppercase">{language}</span>
        )}
        <button
          onClick={handleCopy}
          className="p-1.5 text-secondary hover:text-foreground rounded transition-colors"
          title="Copy code"
        >
          {copied ? (
            <Check className="w-4 h-4 text-success" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Code Content */}
      <div className="overflow-x-auto">
        <pre className="p-4 m-0 text-sm leading-relaxed">
          <code className={`language-${language}`}>
            {lines.map((_, index) => {
              const lineNum = index + 1;
              const annotation = getAnnotation(lineNum);
              const hasAnnotation = annotation !== undefined;
              const isHovered = hoveredLine === lineNum;

              return (
                <div
                  key={index}
                  className={`relative ${hasAnnotation ? "cursor-help" : ""}`}
                  onMouseEnter={() => setHoveredLine(lineNum)}
                  onMouseLeave={() => setHoveredLine(null)}
                >
                  <div className="flex">
                    {showLineNumbers && (
                      <span className="select-none text-secondary/50 w-8 flex-shrink-0 text-right pr-4">
                        {lineNum}
                      </span>
                    )}
                    <span
                      dangerouslySetInnerHTML={{
                        __html: highlighted.split("\n")[index] + "\n",
                      }}
                    />
                    {hasAnnotation && (
                      <span className="ml-2 w-2 h-2 rounded-full bg-accent/50 flex-shrink-0 mt-2" />
                    )}
                  </div>

                  {/* Annotation Tooltip */}
                  {hasAnnotation && isHovered && (
                    <div className="absolute left-0 top-full mt-2 z-10 bg-foreground text-background text-sm p-3 rounded-lg shadow-lg max-w-md">
                      <div className="font-semibold mb-1">Line {lineNum}</div>
                      <div className="text-sm opacity-90">{annotation.text}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
