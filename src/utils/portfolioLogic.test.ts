import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCognitiveLoad,
  filterCommands,
  filterTechStack,
  hasContactErrors,
  validateContactForm,
  type CommandActionItem,
  type StudySessionTask,
  type TechItem,
} from './portfolioLogic';
import {
  COMMAND_PALETTE_ITEMS,
  PROFILE,
  SKILL_CLUSTERS,
  TECH_STACK,
} from '../data/portfolioData';

const sampleTech: TechItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'web',
    categoryLabel: 'Web & Frontend',
    role: 'Component UI',
    summary: 'Modular SPAs',
    practicalUse: 'Interactive views',
    sampleLabel: 'Hook',
    sampleCode: 'useState()',
    relatedProject: 'STUDY-TRACK',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'ai-data',
    categoryLabel: 'AI & Backend',
    role: 'Postgres & Auth',
    summary: 'Realtime persistence',
    practicalUse: 'Row-level security',
    sampleLabel: 'SQL',
    sampleCode: 'select * from study_blocks;',
    relatedProject: 'STUDY-TRACK',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'systems',
    categoryLabel: 'Systems & Core',
    role: 'OS Environment',
    summary: 'CLI & shell workflows',
    practicalUse: 'Terminal builds',
    sampleLabel: 'Shell',
    sampleCode: 'npm run build',
    relatedProject: 'All',
  },
];

const sampleCommands: CommandActionItem[] = [
  {
    id: 'stack-supabase',
    title: 'Inspect Supabase in Stack',
    subtitle: 'Postgres schema & RLS',
    group: 'Tech Stack',
    keywords: 'supabase postgres database',
  },
  {
    id: 'open-resume',
    title: 'View Resume',
    subtitle: 'SATI Vidisha CV',
    group: 'Actions',
    keywords: 'resume cv pdf',
  },
];

test('filterTechStack returns all items when category is all', () => {
  assert.equal(filterTechStack(sampleTech, 'all').length, 3);
});

test('filterTechStack filters items strictly by category', () => {
  const aiItems = filterTechStack(sampleTech, 'ai-data');
  assert.equal(aiItems.length, 1);
  assert.equal(aiItems[0].id, 'supabase');
});

test('filterCommands returns all commands when query is empty and filters by keyword', () => {
  assert.equal(filterCommands(sampleCommands, '').length, 2);
  const matched = filterCommands(sampleCommands, 'postgres');
  assert.equal(matched.length, 1);
  assert.equal(matched[0].id, 'stack-supabase');
});

test('validateContactForm rejects empty fields and invalid emails', () => {
  const errors = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(hasContactErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);
});

test('validateContactForm accepts valid input with optional empty subject', () => {
  const errors = validateContactForm({
    name: 'Riya Sharma',
    email: 'riya@example.com',
    subject: '',
    message: 'Would love to collaborate on an upcoming hackathon build.',
  });
  assert.equal(hasContactErrors(errors), false);
});

test('calculateCognitiveLoad computes remaining minutes and load band accurately', () => {
  const tasks: StudySessionTask[] = [
    {
      id: '1',
      subject: 'CS101',
      title: 'C Pointers Practice',
      durationMinutes: 60,
      difficulty: 3,
      completed: false,
    },
    {
      id: '2',
      subject: 'MATH',
      title: 'Linear Algebra Notes',
      durationMinutes: 45,
      difficulty: 2,
      completed: true,
    },
    {
      id: '3',
      subject: 'WEB',
      title: 'Supabase Row Policies',
      durationMinutes: 90,
      difficulty: 3,
      completed: false,
    },
  ];

  const summary = calculateCognitiveLoad(tasks);
  assert.equal(summary.totalMinutes, 195);
  assert.equal(summary.remainingMinutes, 150);
  assert.equal(summary.completedCount, 1);
  assert.equal(summary.totalCount, 3);
  assert.equal(summary.loadBand, 'Intense');
  assert.ok(summary.loadScore >= 70 && summary.loadScore <= 100);
});

test('portfolio data omits phone number and limits Programming Languages to Python, C, and Java', () => {
  assert.equal('phone' in PROFILE, false);
  assert.ok(PROFILE.email);
  assert.ok(PROFILE.location);
  assert.ok(PROFILE.githubUrl);
  assert.equal(PROFILE.linkedinUrl, 'https://www.linkedin.com/in/archita-jain902');

  const programmingCluster = SKILL_CLUSTERS.find(
    (c) => c.id === 'programming-cluster'
  );
  assert.ok(programmingCluster);
  assert.deepEqual(
    programmingCluster.skills.map((s) => s.label),
    ['Python', 'C', 'Java (Currently Learning)']
  );

  assert.equal(
    TECH_STACK.some((item) => /javascript|typescript/i.test(item.name)),
    false
  );

  assert.equal(
    COMMAND_PALETTE_ITEMS.some(
      (cmd) =>
        cmd.subtitle.includes('8817545344') ||
        /\bphone\b/i.test(cmd.keywords) ||
        /\b(javascript|typescript)\b/i.test(cmd.keywords)
    ),
    false
  );
});
