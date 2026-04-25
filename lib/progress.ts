// Progress tracking utilities for Claude Code Academy

export interface LessonProgress {
  completed: boolean;
  lastAccessed: number;
}

export interface ModuleProgress {
  [lessonSlug: string]: LessonProgress;
}

export interface UserProgress {
  [moduleSlug: string]: ModuleProgress;
}

const STORAGE_KEY = "claude-academy-progress";

export function getProgress(): UserProgress {
  if (typeof window === "undefined") return {};

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function setProgress(moduleSlug: string, lessonSlug: string, completed: boolean): void {
  if (typeof window === "undefined") return;

  const progress = getProgress();

  if (!progress[moduleSlug]) {
    progress[moduleSlug] = {};
  }

  progress[moduleSlug][lessonSlug] = {
    completed,
    lastAccessed: Date.now(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function isLessonCompleted(moduleSlug: string, lessonSlug: string): boolean {
  const progress = getProgress();
  return progress[moduleSlug]?.[lessonSlug]?.completed ?? false;
}

export function getModuleCompletionPercentage(moduleSlug: string, totalLessons: number): number {
  const progress = getProgress();
  const moduleProgress = progress[moduleSlug];

  if (!moduleProgress) return 0;

  const completedCount = Object.values(moduleProgress).filter(
    (lesson) => lesson.completed
  ).length;

  return Math.round((completedCount / totalLessons) * 100);
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
