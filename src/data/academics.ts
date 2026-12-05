// Academics: scores and years only. No documents.
// score: null shows a dash. Text starting with "TODO" shows as a marked placeholder.

export interface AcademicEntry {
  title: string;
  /** Parts joined with a middle dot under the title. */
  meta: string[];
  score: string | null;
  unit: string;
  /** Optional coursework chips. */
  tags?: string[];
}

export const academics: AcademicEntry[] = [
  {
    title: 'B.E. Electronics and Communication',
    meta: ['CBIT Hyderabad', 'graduating 2027'],
    score: '9.17',
    unit: 'CGPA',
    // From the approved design. Confirm or edit.
    tags: ['Digital design', 'VLSI', 'Signals', 'Embedded', 'IoT lab'],
  },
  {
    title: 'Class 12',
    meta: ['TODO: school name', 'TODO: board', '2022'],
    score: null,
    unit: '%',
  },
  {
    title: 'Class 10',
    meta: ['TODO: school name', 'TODO: board', '2020'],
    score: null,
    unit: '%',
  },
];

export interface Publication {
  title: string;
  venue: string;
  /** Link to the paper. Empty links to the project page instead. */
  url: string;
  /** Slug of the related project in src/content/projects/. */
  project?: string;
}

export const publications: Publication[] = [
  {
    title: 'TODO: paper title',
    venue: 'ROCS 2026',
    url: '',
    project: 'cnn-accelerator',
  },
];
