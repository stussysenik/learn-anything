import type { Breakdown, Grade, Schedule } from "./compose";
import { nextSchedule } from "./compose";

// Session-scoped on purpose: nothing leaves the device, nothing claims to persist.
const studies = new Map<string, Breakdown>();
const progress = new Map<string, Record<string, Schedule>>();

export function saveStudy(study: Breakdown): void {
  studies.set(study.id, study);
  progress.set(study.id, {});
}

export function getStudy(id: string): Breakdown | undefined {
  return studies.get(id);
}

export function recentStudies(limit = 3): Breakdown[] {
  return [...studies.values()].sort((a, b) => b.createdAt - a.createdAt).slice(0, limit);
}

export function getProgress(id: string): Record<string, Schedule> {
  return progress.get(id) ?? {};
}

export function gradeCard(studyId: string, cardId: string, grade: Grade): Schedule {
  const current = progress.get(studyId) ?? {};
  const next = nextSchedule(current[cardId], grade);
  progress.set(studyId, { ...current, [cardId]: next });
  return next;
}
