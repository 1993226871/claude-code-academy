import Link from "next/link";
import { Github, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-secondary">
              Claude Code Architecture Academy
            </p>
            <p className="text-xs text-secondary mt-1">
              An educational resource for understanding Claude Code&apos;s internals
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="https://github.com/anthropics/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-foreground transition-colors"
            >
              <Github className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-xs text-secondary">
            Built with <Heart className="inline w-3 h-3 text-error" /> for the developer community
          </p>
        </div>
      </div>
    </footer>
  );
}
