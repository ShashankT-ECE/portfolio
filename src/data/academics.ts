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
    meta: ['Chaitanya Bharathi Institute of Technology, Hyderabad', '2023 to 2027'],
    score: '9.17',
    unit: 'CGPA',
    tags: ['Digital Electronics', 'CMOS VLSI', 'Verilog'],
  },
  {
    title: 'Class 12',
    meta: ['Page Junior College', 'SSC', '2020 to 2022'],
    score: '96.9',
    unit: '%',
  },
  {
    title: 'Class 10',
    meta: ['Little Flower High School', 'SSC', '2020'],
    score: '9.8',
    unit: 'GPA',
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

// No publications to list. Add one as { title, venue, url, project } and the
// "Publication" section on /academics/ appears on its own.
export const publications: Publication[] = [];
