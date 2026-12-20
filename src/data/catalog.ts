export interface YearInfo {
  id: number;
  title: string;
  shortTitle: string;
  desc: string;
  semesters: number[];
}

export interface SemesterInfo {
  id: number;
  name: string;
  year: number;
  desc: string;
}

export interface SubjectInfo {
  id: string;
  slug: string;
  name: string;
  semester: number;
  year: number;
  icon: string;
  status?: 'available' | 'coming_soon';
}

export interface SyllabusInfo {
  id: number;
  name: string;
  year: number;
  link: string;
  status?: 'available' | 'coming_soon';
}

export const SITE_CONFIG = {
  name: 'RTU Notes',
  url: 'https://rtunotes.in',
  googleFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLScYcvcNuQ6L2e2zpklMp61QYEjDpIHfApVYtGJNgnVY3m0-NA/viewform',
  contactUrl: 'https://yuvraj.rtunotes.in',
  formEntries: {
    action: 'entry.1219573920',
    branchSem: 'entry.616813986',
    subject: 'entry.1941603091',
    unitOrYear: 'entry.1753262571',
  },
};

export const YEARS: YearInfo[] = [
  { id: 1, title: 'First Year', shortTitle: '1st Year', desc: 'Semesters 1 & 2', semesters: [1, 2] },
  { id: 2, title: 'Second Year', shortTitle: '2nd Year', desc: 'Semesters 3 & 4', semesters: [3, 4] },
  { id: 3, title: 'Third Year', shortTitle: '3rd Year', desc: 'Semesters 5 & 6', semesters: [5, 6] },
  { id: 4, title: 'Fourth Year', shortTitle: '4th Year', desc: 'Semesters 7 & 8', semesters: [7, 8] },
];

export const SEMESTERS: SemesterInfo[] = [
  { id: 1, name: 'Semester 1', year: 1, desc: '1st Year' },
  { id: 2, name: 'Semester 2', year: 1, desc: '1st Year' },
  { id: 3, name: 'Semester 3', year: 2, desc: '2nd Year' },
  { id: 4, name: 'Semester 4', year: 2, desc: '2nd Year' },
  { id: 5, name: 'Semester 5', year: 3, desc: '3rd Year' },
  { id: 6, name: 'Semester 6', year: 3, desc: '3rd Year' },
  { id: 7, name: 'Semester 7', year: 4, desc: '4th Year' },
  { id: 8, name: 'Semester 8', year: 4, desc: '4th Year' },
];

export const SYLLABUS_DATA: SyllabusInfo[] = [
  { id: 1, name: '1st Year Syllabus (CSE)', year: 1, link: '/assets/syllabus/CSE-Sylabus-1st-Year.pdf' },
  { id: 3, name: '3rd Sem Syllabus (CSE)', year: 2, link: '/assets/syllabus/CSE-Sylabus-3rd-Sem.pdf' },
  { id: 4, name: '4th Sem Syllabus (CSE)', year: 2, link: '/assets/syllabus/CSE-Sylabus-4th-Sem.pdf' },
  { id: 5, name: '3rd Year Syllabus (CSE)', year: 3, link: '/assets/syllabus/CSE-Sylabus-5th-6th-Sem.pdf' },
  { id: 7, name: '7th Sem Syllabus (CSE)', year: 4, link: '#', status: 'coming_soon' },
  { id: 8, name: '8th Sem Syllabus (CSE)', year: 4, link: '#', status: 'coming_soon' },
];

export const SUBJECTS: SubjectInfo[] = [
  // Semester 1
  { id: 'EM1', slug: 'em1', name: 'Engineering Mathematics-I', semester: 1, year: 1, icon: 'fa-solid fa-calculator' },
  { id: 'HV', slug: 'hv', name: 'Human Values', semester: 1, year: 1, icon: 'fa-solid fa-heart' },
  { id: 'BCE', slug: 'bce', name: 'Basic Civil Engineering', semester: 1, year: 1, icon: 'fa-solid fa-building' },
  { id: 'BME', slug: 'bme', name: 'Basic Mechanical Engineering', semester: 1, year: 1, icon: 'fa-solid fa-gear' },
  { id: 'EC', slug: 'ec', name: 'Engineering Chemistry', semester: 1, year: 1, icon: 'fa-solid fa-flask' },

  // Semester 2
  { id: 'EM2', slug: 'em2', name: 'Engineering Mathematics-II', semester: 2, year: 1, icon: 'fa-solid fa-square-root-variable' },
  { id: 'BEE', slug: 'bee', name: 'Basic Electrical Engineering', semester: 2, year: 1, icon: 'fa-solid fa-bolt' },
  { id: 'EP', slug: 'ep', name: 'Engineering Physics', semester: 2, year: 1, icon: 'fa-solid fa-atom' },
  { id: 'PPS', slug: 'pps', name: 'Programming for Problem Solving', semester: 2, year: 1, icon: 'fa-solid fa-code' },
  { id: 'CS', slug: 'cs', name: 'Communication Skills', semester: 2, year: 1, icon: 'fa-solid fa-comments' },

  // Semester 3
  { id: 'AEM', slug: 'aem', name: 'Advanced Engineering Mathematics', semester: 3, year: 2, icon: 'fa-solid fa-calculator' },
  { id: 'MEFA', slug: 'mefa', name: 'Managerial Economics and Financial Accounting', semester: 3, year: 2, icon: 'fa-solid fa-chart-line' },
  { id: 'DE', slug: 'de', name: 'Digital Electronics', semester: 3, year: 2, icon: 'fa-solid fa-microchip' },
  { id: 'DSA', slug: 'dsa', name: 'Data Structures and Algorithm', semester: 3, year: 2, icon: 'fa-solid fa-network-wired' },
  { id: 'OOPs', slug: 'oops', name: 'Object Oriented Programming', semester: 3, year: 2, icon: 'fa-solid fa-laptop-code' },
  { id: 'SE', slug: 'se', name: 'Software Engineering', semester: 3, year: 2, icon: 'fa-solid fa-diagram-project' },

  // Semester 4
  { id: 'DMS', slug: 'dms', name: 'Discrete Mathematics Structure', semester: 4, year: 2, icon: 'fa-solid fa-brain' },
  { id: 'TC', slug: 'tc', name: 'Technical Communication', semester: 4, year: 2, icon: 'fa-solid fa-bullhorn' },
  { id: 'MPI_CSE', slug: 'mpi-cse', name: 'Microprocessor & Interfaces (CSE)', semester: 4, year: 2, icon: 'fa-solid fa-microchip' },
  { id: 'DBMS', slug: 'dbms', name: 'Database Management System', semester: 4, year: 2, icon: 'fa-solid fa-database' },
  { id: 'TOC', slug: 'toc', name: 'Theory Of Computation', semester: 4, year: 2, icon: 'fa-solid fa-sitemap' },
  { id: 'POC', slug: 'poc', name: 'Principle of Communication', semester: 4, year: 2, icon: 'fa-solid fa-tower-broadcast' },
  { id: 'DCCN', slug: 'dccn', name: 'Data Communication and Computer Networks', semester: 4, year: 2, icon: 'fa-solid fa-network-wired' },

  // Semester 5
  { id: 'ITC', slug: 'itc', name: 'Information Theory and Computation', semester: 5, year: 3, icon: 'fa-solid fa-circle-nodes' },
  { id: 'OS', slug: 'os', name: 'Operating System', semester: 5, year: 3, icon: 'fa-solid fa-desktop' },
  { id: 'CGM', slug: 'cgm', name: 'Computer Graphics and Multimedia', semester: 5, year: 3, icon: 'fa-solid fa-palette' },
  { id: 'AOA', slug: 'aoa', name: 'Analysis of Algorithm', semester: 5, year: 3, icon: 'fa-solid fa-chart-simple' },
  { id: 'CD', slug: 'cd', name: 'Compiler Design', semester: 5, year: 3, icon: 'fa-solid fa-file-code' },
  { id: 'WC', slug: 'wc', name: 'Wireless Communication', semester: 5, year: 3, icon: 'fa-solid fa-wifi' },
  { id: 'MPI_IT', slug: 'mpi-it', name: 'Microprocessor & Interfaces (IT)', semester: 5, year: 3, icon: 'fa-solid fa-microchip' },

  // Semester 6
  { id: 'DIP', slug: 'dip', name: 'Digital Image Processing', semester: 6, year: 3, icon: 'fa-solid fa-image' },
  { id: 'ML', slug: 'ml', name: 'Machine Learning', semester: 6, year: 3, icon: 'fa-solid fa-robot' },
  { id: 'CAO', slug: 'cao', name: 'Computer Architecture and Organization', semester: 6, year: 3, icon: 'fa-solid fa-server' },
  { id: 'ISS', slug: 'iss', name: 'Information Security System', semester: 6, year: 3, icon: 'fa-solid fa-shield-halved' },
  { id: 'AI', slug: 'ai', name: 'Artificial Intelligence', semester: 6, year: 3, icon: 'fa-solid fa-brain' },
  { id: 'DS', slug: 'ds', name: 'Distributed System', semester: 6, year: 3, icon: 'fa-solid fa-network-wired' },
  { id: 'CC', slug: 'cc', name: 'Cloud Computing', semester: 6, year: 3, icon: 'fa-solid fa-cloud' },

  // Semester 7
  { id: 'BDA', slug: 'bda', name: 'Big Data Analytics', semester: 7, year: 4, icon: 'fa-solid fa-database', status: 'coming_soon' },
  { id: 'IOT', slug: 'iot', name: 'Internet of Things', semester: 7, year: 4, icon: 'fa-solid fa-microchip', status: 'coming_soon' },
  { id: 'IS', slug: 'is', name: 'Information Security', semester: 7, year: 4, icon: 'fa-solid fa-lock', status: 'coming_soon' },

  // Semester 8
  { id: 'DM', slug: 'dm', name: 'Disaster Management', semester: 8, year: 4, icon: 'fa-solid fa-triangle-exclamation', status: 'coming_soon' },
  { id: 'CS_SEC', slug: 'cs-sec', name: 'Cyber Security', semester: 8, year: 4, icon: 'fa-solid fa-shield-cat', status: 'coming_soon' },
];

export function getYearInfo(yearId: number): YearInfo | undefined {
  return YEARS.find((y) => y.id === yearId);
}

export function getSemesterInfo(semId: number): SemesterInfo | undefined {
  return SEMESTERS.find((s) => s.id === semId);
}

export function getSubjectsBySemester(semId: number): SubjectInfo[] {
  return SUBJECTS.filter((s) => s.semester === semId);
}

export function getSubjectById(id: string): SubjectInfo | undefined {
  return SUBJECTS.find((s) => s.id.toUpperCase() === id.toUpperCase());
}

export function getSubjectBySlug(slug: string): SubjectInfo | undefined {
  return SUBJECTS.find((s) => s.slug.toLowerCase() === slug.toLowerCase());
}

export function getFeedbackFormUrl(options?: {
  subject?: string;
  action?: string;
  unit?: string;
  semester?: number;
}): string {
  const base = SITE_CONFIG.googleFormUrl;
  if (!options) return base;

  const params = new URLSearchParams();
  if (options.action) params.set(SITE_CONFIG.formEntries.action, options.action);
  if (options.subject) params.set(SITE_CONFIG.formEntries.subject, options.subject);
  if (options.unit) params.set(SITE_CONFIG.formEntries.unitOrYear, options.unit);
  if (options.semester) {
    const sem = Number(options.semester);
    if (sem === 1 || sem === 2) params.set(SITE_CONFIG.formEntries.branchSem, '1st Year (Semester 1 & 2)');
    else if (sem === 3) params.set(SITE_CONFIG.formEntries.branchSem, '2nd Year (Semester 3)');
    else if (sem === 4) params.set(SITE_CONFIG.formEntries.branchSem, '2nd Year (Semester 4)');
    else if (sem === 5) params.set(SITE_CONFIG.formEntries.branchSem, '3rd Year (Semester 5)');
    else if (sem === 6) params.set(SITE_CONFIG.formEntries.branchSem, '3rd Year (Semester 6)');
    else if (sem === 7 || sem === 8) params.set(SITE_CONFIG.formEntries.branchSem, '4th Year (Semester 7 & 8)');
  }

  const qs = params.toString();
  return qs ? `${base}?usp=pp_url&${qs}` : base;
}
