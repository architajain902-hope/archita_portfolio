export type TechCategory =
  | 'all'
  | 'web'
  | 'programming'
  | 'ai-data'
  | 'systems'
  | 'leadership';

export interface TechItem {
  id: string;
  name: string;
  category: Exclude<TechCategory, 'all'>;
  categoryLabel: string;
  role: string;
  summary: string;
  practicalUse: string;
  sampleLabel: string;
  sampleCode: string;
  relatedProject: string;
}

export interface SkillBadgeEntry {
  label: string;
  filterKey?: string;
}

export interface SkillClusterItem {
  id: string;
  category: Exclude<TechCategory, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  skills: SkillBadgeEntry[];
}

export interface AchievementItem {
  id: string;
  rankBadge: string;
  title: string;
  event: string;
  detail: string;
  accent: 'cyan' | 'amber' | 'emerald' | 'sky';
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
}

export interface LeadershipRoleItem {
  id: string;
  role: string;
  organization: string;
  summary: string;
  highlights?: string[];
}

export interface StudySessionTask {
  id: string;
  subject: string;
  title: string;
  durationMinutes: number;
  difficulty: 1 | 2 | 3;
  completed: boolean;
}

export interface CommandActionItem {
  id: string;
  title: string;
  subtitle: string;
  group: 'Navigation' | 'Projects & Demo' | 'Tech Stack' | 'Actions';
  keywords: string;
  href?: string;
  shortcut?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'Shipped' | 'Upcoming';
  timeframe: string;
  stackSummary: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  liveDemoAvailable: boolean;
  sourceCodeUrl?: string;
  architectureNotes: string[];
}

export interface ConceptProjectItem {
  id: string;
  name: string;
  badge: string;
  eventTag: string;
  year: string;
  techBadges: string[];
  description: string;
  highlights: [string, string, string];
  telemetryLabels: {
    region: string;
    pipeline: string;
    geospatialEngine: string;
  };
}

export interface CommunityHighlight {
  id: string;
  organization: string;
  role: string;
  timeframe: string;
  summary: string;
  takeaways: string[];
  focusArea: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface CognitiveLoadSummary {
  totalMinutes: number;
  remainingMinutes: number;
  completedCount: number;
  totalCount: number;
  loadScore: number;
  loadBand: 'Light' | 'Balanced' | 'Intense';
}

export function filterTechStack(
  items: TechItem[],
  category: TechCategory
): TechItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function filterCommands(
  commands: CommandActionItem[],
  query: string
): CommandActionItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return commands;
  }
  return commands.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(normalized) ||
      cmd.subtitle.toLowerCase().includes(normalized) ||
      cmd.keywords.toLowerCase().includes(normalized) ||
      cmd.group.toLowerCase().includes(normalized)
  );
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length > 0 && trimmedSubject.length < 3) {
    errors.subject = 'Subject should be at least 3 characters if provided.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return errors;
}

export function hasContactErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function calculateCognitiveLoad(
  tasks: StudySessionTask[]
): CognitiveLoadSummary {
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;

  const totalMinutes = tasks.reduce((acc, t) => acc + t.durationMinutes, 0);
  const remainingTasks = tasks.filter((t) => !t.completed);
  const remainingMinutes = remainingTasks.reduce(
    (acc, t) => acc + t.durationMinutes,
    0
  );

  const weightedRemainingLoad = remainingTasks.reduce(
    (acc, t) => acc + t.durationMinutes * (0.65 + t.difficulty * 0.35),
    0
  );

  // Scale 240 weighted minutes (~4 intense hours) to 100% capacity
  const rawScore = Math.round((weightedRemainingLoad / 240) * 100);
  const loadScore = Math.max(0, Math.min(100, rawScore));

  let loadBand: CognitiveLoadSummary['loadBand'] = 'Light';
  if (loadScore >= 70) {
    loadBand = 'Intense';
  } else if (loadScore >= 35) {
    loadBand = 'Balanced';
  }

  return {
    totalMinutes,
    remainingMinutes,
    completedCount,
    totalCount,
    loadScore,
    loadBand,
  };
}
