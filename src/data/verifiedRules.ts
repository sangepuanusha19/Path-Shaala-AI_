import { StateCode, VerifiedRule } from '../types';

export const VERIFIED_RULES: VerifiedRule[] = [
  {
    id: 'tg-eapcet',
    name: 'TG EAPCET',
    state: 'TG',
    category: 'Entrance Exam',
    conductingBody: 'JNTUH for TGCHE',
    portalUrl: 'https://tgche.ac.in',
    portalLabel: 'tgche.ac.in',
    requiredSubjects: '10+2 MPC for Engineering; BiPC for Agriculture & Pharmacy (or MPC for select Pharmacy/Biotechnology courses)',
    verifiedSummary:
      'Conducted by JNTUH on behalf of TGCHE. Engineering requires 10+2 with Mathematics, Physics, and Chemistry (MPC). Agriculture and Pharmacy require BiPC, or MPC for select Pharmacy and Biotechnology courses.',
    alternativeOrLateralNote: 'Diploma holders can enter second-year B.Tech via TG ECET (tgche.ac.in).',
    streamTags: ['MPC', 'BiPC'],
    liveVerificationItems: [
      'Application window, exam dates, and fee schedule',
      'Minimum qualifying marks and normalization rules for current cycle',
      'Branch-wise counseling cutoffs and seat allotment rounds',
    ],
  },
  {
    id: 'tg-polycet',
    name: 'TG POLYCET & TG ECET',
    state: 'TG',
    category: 'Diploma & Lateral Entry',
    conductingBody: 'SBTET Telangana / TGCHE',
    portalUrl: 'https://telangana.gov.in',
    portalLabel: 'telangana.gov.in',
    requiredSubjects: 'Class 10 passed or appearing',
    verifiedSummary:
      'Administered by SBTET Telangana for Class 10 passed or appearing students. Leads to a 3-year Diploma, with lateral entry to second-year B.Tech via TG ECET at https://tgche.ac.in.',
    alternativeOrLateralNote: 'Lateral entry into 2nd-year B.Tech via TG ECET (https://tgche.ac.in).',
    streamTags: ['Class 10', 'Diploma', 'MPC'],
    liveVerificationItems: [
      'POLYCET and ECET notification dates and application fees',
      'Polytechnic seat matrix and rank-based counseling schedule',
    ],
  },
  {
    id: 'tg-epass',
    name: 'Telangana ePASS',
    state: 'TG',
    category: 'Scholarship Portal',
    conductingBody: 'Government of Telangana (CGG)',
    portalUrl: 'https://cgg.gov.in',
    portalLabel: 'cgg.gov.in',
    requiredSubjects: 'Post-matric enrollment & category/income verification',
    verifiedSummary:
      'Official post-matric scholarship and tuition fee reimbursement portal for eligible SC, ST, BC, EBC, Minority, and Disabled students in Telangana.',
    streamTags: ['Class 10', 'MPC', 'BiPC', 'Diploma'],
    liveVerificationItems: [
      'Fresh and renewal registration opening and closing dates',
      'Current income ceiling, attendance threshold, and reimbursement cap rules',
    ],
  },
  {
    id: 'tg-bie',
    name: 'Telangana Intermediate Board (TGBIE)',
    state: 'TG',
    category: 'Intermediate Board',
    conductingBody: 'Telangana Board of Intermediate Education',
    portalUrl: 'https://cgg.gov.in',
    portalLabel: 'cgg.gov.in',
    requiredSubjects: 'Class 10 pass for 10+2 Intermediate (MPC / BiPC / other groups)',
    verifiedSummary:
      'Official board governing 10+2 Intermediate education (including MPC and BiPC streams) in Telangana.',
    streamTags: ['Class 10', 'MPC', 'BiPC'],
    liveVerificationItems: [
      'IPE theory and practical examination timetables',
      'Admission notification and hall ticket release dates',
    ],
  },
  {
    id: 'ap-eapcet',
    name: 'AP EAPCET',
    state: 'AP',
    category: 'Entrance Exam',
    conductingBody: 'JNTUK for APSCHE',
    portalUrl: 'https://ap.gov.in',
    portalLabel: 'ap.gov.in',
    requiredSubjects: '10+2 MPC for Engineering; BiPC for Agriculture & Pharmacy',
    verifiedSummary:
      'Conducted by JNTUK on behalf of APSCHE. Engineering requires 10+2 MPC; Agriculture and Pharmacy require BiPC.',
    alternativeOrLateralNote: 'Diploma holders can pursue lateral entry to B.Tech via AP ECET.',
    streamTags: ['MPC', 'BiPC'],
    liveVerificationItems: [
      'Cycle-specific exam schedule, registration deadlines, and late fees',
      'Web counseling dates, qualifying score, and college-wise cutoffs',
    ],
  },
  {
    id: 'ap-polycet',
    name: 'AP POLYCET & AP ECET',
    state: 'AP',
    category: 'Diploma & Lateral Entry',
    conductingBody: 'SBTET Andhra Pradesh',
    portalUrl: 'https://polycetap.nic.in',
    portalLabel: 'polycetap.nic.in',
    requiredSubjects: 'Class 10 passed or appearing',
    verifiedSummary:
      'Conducted by SBTET AP for Class 10 passed or appearing students, leading to Diploma programs with lateral entry to B.Tech via AP ECET.',
    alternativeOrLateralNote: 'Lateral entry to B.Tech via AP ECET after completing Diploma.',
    streamTags: ['Class 10', 'Diploma', 'MPC'],
    liveVerificationItems: [
      'AP POLYCET application deadlines and hall ticket download window',
      'Polytechnic counseling rounds and seat allotment results',
    ],
  },
  {
    id: 'ap-jnanabhumi',
    name: 'AP Jnanabhumi',
    state: 'AP',
    category: 'Scholarship Portal',
    conductingBody: 'Government of Andhra Pradesh',
    portalUrl: 'https://ap.gov.in',
    portalLabel: 'ap.gov.in',
    requiredSubjects: 'Post-matric enrollment & state eligibility verification',
    verifiedSummary:
      'Official scholarship and fee reimbursement portal for Andhra Pradesh, including Post-Matric Scholarships, Vidya Deevena, and Vasathi Deevena.',
    streamTags: ['Class 10', 'MPC', 'BiPC', 'Diploma'],
    liveVerificationItems: [
      'Scheme-specific enrollment windows and biometric/eKYC deadlines',
      'Current cycle benefit rules and disbursement schedules',
    ],
  },
  {
    id: 'ap-bieap',
    name: 'Andhra Pradesh Intermediate Board (BIEAP)',
    state: 'AP',
    category: 'Intermediate Board',
    conductingBody: 'Board of Intermediate Education, Andhra Pradesh',
    portalUrl: 'https://apcfss.in',
    portalLabel: 'apcfss.in',
    requiredSubjects: 'Class 10 pass for 10+2 Intermediate (MPC / BiPC / other groups)',
    verifiedSummary:
      'Official board overseeing 10+2 Intermediate education (MPC, BiPC, and allied streams) in Andhra Pradesh.',
    streamTags: ['Class 10', 'MPC', 'BiPC'],
    liveVerificationItems: [
      'Intermediate Public Examination (IPE) dates and fee payment schedule',
      'Admission schedules and syllabus updates for the active academic year',
    ],
  },
  {
    id: 'jee-main',
    name: 'JEE Main',
    state: 'NATIONAL',
    category: 'Entrance Exam',
    conductingBody: 'National Testing Agency (NTA)',
    portalUrl: 'https://nta.nic.in',
    portalLabel: 'nta.nic.in',
    requiredSubjects: 'Physics, Mathematics, and Chemistry/Biotechnology/Biology/Technical Vocational subject in 10+2',
    verifiedSummary:
      'National engineering entrance exam conducted by NTA. Requires Physics, Mathematics, and Chemistry/Biotechnology/Biology/Technical Vocational subject in 10+2.',
    streamTags: ['MPC'],
    liveVerificationItems: [
      'Session 1 & Session 2 registration dates and exam shifts',
      'NTA qualifying percentiles and JoSAA/CSAB admission cutoffs',
    ],
  },
  {
    id: 'neet-ug',
    name: 'NEET-UG',
    state: 'NATIONAL',
    category: 'Entrance Exam',
    conductingBody: 'National Testing Agency (NTA)',
    portalUrl: 'https://nta.nic.in',
    portalLabel: 'nta.nic.in',
    requiredSubjects: 'Physics, Chemistry, Biology/Biotechnology, and English in 10+2',
    verifiedSummary:
      'National medical and allied health entrance exam conducted by NTA. Requires Physics, Chemistry, Biology/Biotechnology, and English in 10+2.',
    streamTags: ['BiPC'],
    liveVerificationItems: [
      'NEET-UG registration schedule, exam date, and information bulletin',
      'Category-wise qualifying percentiles and state/all-India counseling cutoffs',
    ],
  },
];

export function getRulesForState(state: StateCode): VerifiedRule[] {
  return VERIFIED_RULES.filter((rule) => rule.state === state || rule.state === 'NATIONAL');
}

export function getRuleById(id: string): VerifiedRule | undefined {
  return VERIFIED_RULES.find((rule) => rule.id === id);
}
