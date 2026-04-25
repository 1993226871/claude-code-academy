import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

const modulesData: Record<string, {
  title: string;
  description: string;
  lessons: { slug: string; title: string }[];
}> = {
  "01-architecture-overview": {
    title: "Architecture Overview",
    description: "Understand the layered architecture and design patterns that power Claude Code",
    lessons: [
      { slug: "01-introduction", title: "Introduction to Layered Architecture" },
      { slug: "02-entry-points", title: "Application Entry Points" },
      { slug: "03-design-patterns", title: "Key Design Patterns" },
    ],
  },
  "02-tool-system": {
    title: "The Tool System",
    description: "Deep dive into the 40+ built-in tools and the factory pattern",
    lessons: [
      { slug: "01-tool-interface", title: "The Tool Interface" },
      { slug: "02-buildtool-factory", title: "The buildTool Factory" },
      { slug: "03-tool-categories", title: "Tool Categories" },
      { slug: "04-tool-execution", title: "Tool Execution Flow" },
    ],
  },
};

interface PageProps {
  params: Promise<{ moduleSlug: string }>;
}

export default async function ModulePage({ params }: PageProps) {
  const { moduleSlug } = await params;
  const module = modulesData[moduleSlug];

  if (!module) {
    notFound();
  }

  const currentIndex = Object.keys(modulesData).indexOf(moduleSlug);
  const prevModule = currentIndex > 0 ? Object.keys(modulesData)[currentIndex - 1] : null;
  const nextModule = currentIndex < Object.keys(modulesData).length - 1
    ? Object.keys(modulesData)[currentIndex + 1]
    : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/learning" className="text-secondary hover:text-accent transition-colors">
          Learning
        </Link>
        <span className="mx-2 text-secondary">/</span>
        <span className="text-foreground">{module.title}</span>
      </nav>

      {/* Module Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">{module.title}</h1>
        <p className="text-secondary text-lg">{module.description}</p>
      </div>

      {/* Lessons List */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden mb-8">
        <div className="p-4 border-b border-border bg-background/50">
          <h2 className="font-semibold flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Lessons in this module
          </h2>
        </div>
        <div className="divide-y divide-border">
          {module.lessons.map((lesson, index) => (
            <Link
              key={lesson.slug}
              href={`/learning/${moduleSlug}/${lesson.slug}`}
              className="flex items-center justify-between p-4 hover:bg-background transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-sm font-medium text-accent">
                  {index + 1}
                </div>
                <span>{lesson.title}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-secondary" />
            </Link>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        {prevModule ? (
          <Link
            href={`/learning/${prevModule}`}
            className="flex items-center gap-2 text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous Module
          </Link>
        ) : (
          <div />
        )}
        {nextModule && (
          <Link
            href={`/learning/${nextModule}`}
            className="flex items-center gap-2 text-secondary hover:text-accent transition-colors"
          >
            Next Module
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(modulesData).map((slug) => ({ moduleSlug: slug }));
}
