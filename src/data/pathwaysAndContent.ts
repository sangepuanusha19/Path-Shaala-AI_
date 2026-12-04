import {
  AgentTask,
  AgentTrackOption,
  CareerPathway,
  LearningResource,
  OpportunityItem,
  ProjectIdea,
  RoadmapStage,
  SevenDayTask,
  StateCode,
  StudentProfile,
} from '../types';

export const DEMO_PROFILE: StudentProfile = {
  educationLevel: 'class10',
  state: 'TG',
  marks: {
    overallPercent: '',
    mathMarks: '',
    physicsMarks: '',
    biologyMarks: '',
    skipped: true,
  },
  interests: {
    math: 4,
    physics: 4,
    biology: 4,
    computing: 4,
  },
  goals: ['Explore MPC vs. BiPC before Intermediate admission', 'Compare Engineering, Biotech, and Medicine routes'],
  budget: null,
  category: null,
  collegePreference: null,
  isDemo: true,
};

export const EMPTY_PROFILE_DRAFT: StudentProfile = {
  educationLevel: 'class10',
  state: 'TG',
  marks: {
    overallPercent: '',
    mathMarks: '',
    physicsMarks: '',
    biologyMarks: '',
    skipped: false,
  },
  interests: {
    math: 3,
    physics: 3,
    biology: 3,
    computing: 3,
  },
  goals: [],
  budget: null,
  category: null,
  collegePreference: null,
  isDemo: false,
};

export function getMissingFieldImpact(profile: StudentProfile): {
  missingFields: string[];
  impacts: { field: string; effect: string }[];
} {
  const missingFields: string[] = [];
  const impacts: { field: string; effect: string }[] = [];

  const hasAnyMarks =
    !profile.marks.skipped &&
    (profile.marks.overallPercent.trim() !== '' ||
      profile.marks.mathMarks.trim() !== '' ||
      profile.marks.physicsMarks.trim() !== '' ||
      profile.marks.biologyMarks.trim() !== '');

  if (!hasAnyMarks) {
    missingFields.push('Academic Marks');
    impacts.push({
      field: 'Academic Marks (Skipped)',
      effect:
        'Board percentage and subject-specific readiness cannot be checked. Verify current minimum 10+2 aggregate rules directly on the official exam portal before applying.',
    });
  }

  if (!profile.budget) {
    missingFields.push('Annual Budget');
    impacts.push({
      field: 'Annual Education Budget (Skipped)',
      effect:
        'Tuition capacity cannot be factored into college-type planning. Check official fee notifications and state reimbursement options rather than estimating fees.',
    });
  }

  if (!profile.category) {
    missingFields.push('Scholarship / Reservation Category');
    impacts.push({
      field: 'Scholarship / Reservation Category (Skipped)',
      effect:
        profile.state === 'TG'
          ? 'Telangana ePASS eligibility (SC, ST, BC, EBC, Minority, Disabled) and category-specific seat rules cannot be pre-checked.'
          : 'AP Jnanabhumi (Post-Matric Scholarships, Vidya Deevena, Vasathi Deevena) and category-specific rules cannot be pre-checked.',
    });
  }

  return { missingFields, impacts };
}

export function computeTopPathways(profile: StudentProfile): CareerPathway[] {
  const { impacts } = getMissingFieldImpact(profile);
  const missingNotes = impacts.map((item) => `${item.field}: ${item.effect}`);
  const state = profile.state;

  const stateEapcetId = state === 'TG' ? 'tg-eapcet' : 'ap-eapcet';
  const statePolycetId = state === 'TG' ? 'tg-polycet' : 'ap-polycet';
  const stateBoardId = state === 'TG' ? 'tg-bie' : 'ap-bieap';
  const stateEapcetLabel = state === 'TG' ? 'TG EAPCET (tgche.ac.in)' : 'AP EAPCET (ap.gov.in)';
  const statePolycetLabel = state === 'TG' ? 'TG POLYCET -> TG ECET' : 'AP POLYCET -> AP ECET';

  const equalCoreInterests =
    profile.interests.math === profile.interests.physics &&
    profile.interests.physics === profile.interests.biology;

  const csPathway: CareerPathway = {
    id: 'cs-ai-mpc',
    rank: 1,
    title: 'Computer Science & AI Engineering (MPC)',
    streamTag: 'MPC',
    matchReason:
      profile.isDemo || equalCoreInterests
        ? 'Aligned with equal stated interests across Mathematics, Physics, and Computing while keeping quantitative engineering routes open.'
        : `Aligned with your stated interest in Mathematics (${profile.interests.math}/5), Physics (${profile.interests.physics}/5), and Computing (${profile.interests.computing}/5).`,
    qualifications: [
      `10+2 MPC via ${state === 'TG' ? 'TGBIE (cgg.gov.in)' : 'BIEAP (apcfss.in)'} or equivalent board.`,
      `Qualify ${stateEapcetLabel} for state B.Tech engineering admissions.`,
      'Qualify JEE Main (nta.nic.in) with Physics, Mathematics, and Chemistry/Biotechnology/Biology/Technical Vocational subject in 10+2.',
    ],
    alternativeRoutes: [
      `3-Year Diploma via ${statePolycetLabel} lateral entry into second-year B.Tech.`,
      'B.Sc. Computer Science / Mathematics after 10+2 if pivoting away from engineering entrance exams.',
    ],
    verifiedPortalIds: [stateBoardId, stateEapcetId, 'jee-main', statePolycetId],
    missingFieldNotes: missingNotes,
  };

  const bioBridgePathway: CareerPathway = {
    id: 'biomed-biotech-bridge',
    rank: 2,
    title: 'Biomedical/Biotechnology Engineering (MPC or BiPC bridge)',
    streamTag: 'MPC / BiPC Bridge',
    matchReason:
      profile.isDemo || equalCoreInterests
        ? 'Bridges your equal interest in Physics, Mathematics, and Biology—allowing entry through Engineering (MPC) or select Biotechnology/Pharmacy paths.'
        : `Connects Biology (${profile.interests.biology}/5) with Physics (${profile.interests.physics}/5) and Maths (${profile.interests.math}/5) across engineering and life sciences.`,
    qualifications:
      state === 'TG'
        ? [
            '10+2 MPC for B.Tech Biomedical/Biotechnology Engineering via TG EAPCET (tgche.ac.in) or JEE Main (nta.nic.in).',
            '10+2 BiPC (or MPC for select Pharmacy/Biotechnology courses) under TG EAPCET (tgche.ac.in).',
          ]
        : [
            '10+2 MPC for B.Tech Engineering programs via AP EAPCET (ap.gov.in) or JEE Main (nta.nic.in).',
            '10+2 BiPC for Biotechnology/Pharmacy routes under AP EAPCET (ap.gov.in).',
          ],
    alternativeRoutes: [
      'B.Sc. Biotechnology / Bioinformatics followed by M.Tech or research fellowships.',
      `3-Year Polytechnic Diploma via ${statePolycetLabel} in relevant allied engineering branches.`,
    ],
    verifiedPortalIds: [stateEapcetId, 'jee-main', stateBoardId],
    missingFieldNotes: missingNotes,
  };

  const medicinePathway: CareerPathway = {
    id: 'medicine-allied-bipc',
    rank: 3,
    title: 'Medicine & Allied Health Sciences (BiPC)',
    streamTag: 'BiPC',
    matchReason:
      profile.isDemo || equalCoreInterests
        ? 'Directly addresses your strong Biology interest alongside Physics and Chemistry, preserving clinical and healthcare pathways.'
        : `Aligned with your stated interest in Biology (${profile.interests.biology}/5) and clinical/health-science goals.`,
    qualifications: [
      `10+2 BiPC with Physics, Chemistry, Biology/Biotechnology, and English via ${state === 'TG' ? 'TGBIE' : 'BIEAP'}.`,
      'NEET-UG (nta.nic.in) for MBBS, BDS, AYUSH, and allied medical admissions.',
      `${stateEapcetLabel} (BiPC stream) for Agriculture, Pharmacy, and allied life-science degrees.`,
    ],
    alternativeRoutes: [
      'B.Pharm / Pharm.D / B.Sc. Nursing / Allied Health Sciences via state BiPC counseling.',
      'Clinical Data Management or Biomedical Research after B.Sc. Life Sciences.',
    ],
    verifiedPortalIds: ['neet-ug', stateEapcetId, stateBoardId],
    missingFieldNotes: missingNotes,
  };

  // For Demo or equal core scores, preserve the exact required ordering
  if (profile.isDemo || equalCoreInterests) {
    return [csPathway, bioBridgePathway, medicinePathway];
  }

  // Deterministic ordering based on stated interests and current stream
  if (profile.educationLevel === 'inter_bipc' || profile.interests.biology > Math.max(profile.interests.math, profile.interests.computing)) {
    return [
      { ...medicinePathway, rank: 1 },
      { ...bioBridgePathway, rank: 2 },
      { ...csPathway, rank: 3 },
    ];
  }

  if (profile.interests.biology >= 4 && profile.interests.math >= 3) {
    return [
      { ...csPathway, rank: 1 },
      { ...bioBridgePathway, rank: 2 },
      { ...medicinePathway, rank: 3 },
    ];
  }

  return [csPathway, bioBridgePathway, medicinePathway];
}

export function getRoadmapStages(state: StateCode): RoadmapStage[] {
  const isTG = state === 'TG';
  const boardPortal = isTG ? 'tg-bie' : 'ap-bieap';
  const eapcetPortal = isTG ? 'tg-eapcet' : 'ap-eapcet';
  const polycetPortal = isTG ? 'tg-polycet' : 'ap-polycet';
  const scholarshipPortal = isTG ? 'tg-epass' : 'ap-jnanabhumi';

  return [
    {
      id: 'stage-1',
      stageNumber: 1,
      title: 'Class 10',
      timeframeLabel: 'Foundation Stage',
      summary: 'Complete Class 10 board exams and evaluate MPC, BiPC, or 3-year Polytechnic Diploma paths.',
      milestones: [
        {
          id: 's1-m1',
          label: 'Complete Class 10 Board preparation',
          detail: 'Build core conceptual clarity in Mathematics, Physical Science, and Biological Science.',
        },
        {
          id: 's1-m2',
          label: 'Compare 10+2 Intermediate vs. POLYCET Diploma',
          detail: isTG
            ? 'Review TGBIE Intermediate groups and SBTET Telangana POLYCET Diploma options.'
            : 'Review BIEAP Intermediate groups and SBTET AP POLYCET Diploma options.',
          verifiedPortalId: polycetPortal,
        },
        {
          id: 's1-m3',
          label: 'Check scholarship documentation readiness',
          detail: isTG
            ? 'Review Telangana ePASS eligibility categories on cgg.gov.in.'
            : 'Review AP Jnanabhumi Post-Matric / Vidya Deevena / Vasathi Deevena info on ap.gov.in.',
          verifiedPortalId: scholarshipPortal,
        },
      ],
    },
    {
      id: 'stage-2',
      stageNumber: 2,
      title: 'Inter/Diploma',
      timeframeLabel: '10+2 or 3-Year Diploma',
      summary: 'Enroll in Intermediate (MPC or BiPC) or a 3-year SBTET Polytechnic Diploma.',
      milestones: [
        {
          id: 's2-m1',
          label: `Confirm ${isTG ? 'TGBIE' : 'BIEAP'} subject combination`,
          detail: 'Select MPC for Engineering/JEE Main or BiPC for NEET-UG/Medicine/Pharmacy/Agriculture.',
          verifiedPortalId: boardPortal,
        },
        {
          id: 's2-m2',
          label: 'Maintain consistent IPE / Semester attendance and lab records',
          detail: 'Strong board fundamentals support both state entrance exams and national tests.',
        },
        {
          id: 's2-m3',
          label: 'Track Diploma lateral-entry option if applicable',
          detail: isTG
            ? 'Diploma students prepare for TG ECET (tgche.ac.in) for 2nd-year B.Tech admission.'
            : 'Diploma students prepare for AP ECET for 2nd-year B.Tech admission.',
          verifiedPortalId: polycetPortal,
        },
      ],
    },
    {
      id: 'stage-3',
      stageNumber: 3,
      title: 'Entrance Exam',
      timeframeLabel: 'Qualifying Assessments',
      summary: 'Register and appear for verified state and national entrance examinations.',
      milestones: [
        {
          id: 's3-m1',
          label: `Verify ${isTG ? 'TG EAPCET' : 'AP EAPCET'} official notification`,
          detail: 'Check current cycle dates, subject eligibility, and application steps on the official portal.',
          verifiedPortalId: eapcetPortal,
        },
        {
          id: 's3-m2',
          label: 'Verify NTA JEE Main or NEET-UG bulletin',
          detail: 'Confirm 10+2 subject requirements and exam schedule on nta.nic.in.',
          verifiedPortalId: 'jee-main',
        },
        {
          id: 's3-m3',
          label: 'Participate in official web counseling and document verification',
          detail: 'Keep mark memos, transfer certificates, and scholarship eligibility proofs ready.',
        },
      ],
    },
    {
      id: 'stage-4',
      stageNumber: 4,
      title: 'Degree',
      timeframeLabel: 'Undergraduate Program',
      summary: 'Complete foundational coursework in B.Tech, MBBS/Allied Health, or B.Sc./B.Pharm.',
      milestones: [
        {
          id: 's4-m1',
          label: 'Complete first-year core engineering or life-science foundation',
          detail: 'Focus on programming/calculus (MPC) or anatomy/biochemistry/molecular biology (BiPC).',
        },
        {
          id: 's4-m2',
          label: `Apply for ${isTG ? 'Telangana ePASS' : 'AP Jnanabhumi'} if eligible`,
          detail: 'Submit fresh or renewal post-matric application within official portal windows.',
          verifiedPortalId: scholarshipPortal,
        },
        {
          id: 's4-m3',
          label: 'Select specialization electives aligned with target career track',
          detail: 'Explore AI/Systems, Biomedical Instrumentation, or Clinical Sciences electives.',
        },
      ],
    },
    {
      id: 'stage-5',
      stageNumber: 5,
      title: 'Skills',
      timeframeLabel: 'Core Technical & Domain Mastery',
      summary: 'Bridge classroom syllabus with industry and research competencies.',
      milestones: [
        {
          id: 's5-m1',
          label: 'Master problem solving & quantitative tools',
          detail: 'Python/Data Structures for MPC; Biopython, Lab Protocols, or Clinical Biostatistics for BiPC/Biotech.',
        },
        {
          id: 's5-m2',
          label: 'Complete structured free coursework',
          detail: 'Use NCERT, SWAYAM/NPTEL, and open lab guides to close foundational gaps.',
        },
        {
          id: 's5-m3',
          label: 'Document technical notes and reproducible workflows',
          detail: 'Practice Git version control or structured clinical/lab notebooks.',
        },
      ],
    },
    {
      id: 'stage-6',
      stageNumber: 6,
      title: 'Projects',
      timeframeLabel: 'Applied Portfolio',
      summary: 'Build verifiable domain projects with clear documentation.',
      milestones: [
        {
          id: 's6-m1',
          label: 'Build 1 foundational domain project',
          detail: 'Select an idea from the Build & Showcase module and complete the MVP.',
        },
        {
          id: 's6-m2',
          label: 'Write a clean README and problem breakdown',
          detail: 'Explain methodology, assumptions, limitations, and verification results.',
        },
        {
          id: 's6-m3',
          label: 'Complete the 6-point Portfolio Checklist',
          detail: 'Ensure reproducibility, accessibility, and clear demo screenshots or writeups.',
        },
      ],
    },
    {
      id: 'stage-7',
      stageNumber: 7,
      title: 'Opportunities',
      timeframeLabel: 'Hackathons, Research & Internships',
      summary: 'Apply to verified scholarships, student hackathons, and research internships.',
      milestones: [
        {
          id: 's7-m1',
          label: 'Verify active cycle deadlines on official portals',
          detail: 'Never rely on third-party forwards; verify opening/closing dates directly.',
        },
        {
          id: 's7-m2',
          label: 'Participate in 1 team hackathon or biology/biotech symposium',
          detail: 'Build teamwork, presentation clarity, and peer review skills.',
        },
        {
          id: 's7-m3',
          label: 'Apply for faculty-mentored or national student research fellowships',
          detail: 'Prepare a concise statement of interest and project portfolio link.',
        },
      ],
    },
    {
      id: 'stage-8',
      stageNumber: 8,
      title: 'First Job',
      timeframeLabel: 'Career Launch & Higher Studies',
      summary: 'Transition into industry engineering, clinical practice, or postgraduate research.',
      milestones: [
        {
          id: 's8-m1',
          label: 'Prepare domain-specific resume and portfolio walkthrough',
          detail: 'Highlight verifiable projects, coursework, and internships without inflated metrics.',
        },
        {
          id: 's8-m2',
          label: 'Complete mock technical or clinical case interviews',
          detail: 'Practice explaining fundamentals clearly from first principles.',
        },
        {
          id: 's8-m3',
          label: 'Evaluate full-time roles vs. GATE / PG medical / MS options',
          detail: 'Compare direct placement offers against postgraduate specialization.',
        },
      ],
    },
  ];
}

export const LEARNING_RESOURCES: LearningResource[] = [
  {
    id: 'res-ncert',
    title: 'NCERT Official Textbooks (Classes 10, 11 & 12)',
    provider: 'NCERT (Official Free Textbooks)',
    url: 'https://ncert.nic.in/textbook.php',
    isVerifiedOfficialPortal: false,
    focusArea: 'MPC & BiPC Foundation',
    description: 'Core Physics, Chemistry, Mathematics, and Biology chapters aligned with national entrance syllabi.',
  },
  {
    id: 'res-swayam-nptel',
    title: 'SWAYAM & NPTEL Free Online Courses',
    provider: 'Ministry of Education / IITs',
    url: 'https://swayam.gov.in',
    isVerifiedOfficialPortal: false,
    focusArea: 'Engineering, AI & Biotechnology',
    description: 'Free university-level video lectures in Python, Linear Algebra, Biotechnology, and Biomedical Basics.',
  },
  {
    id: 'res-tg-bie',
    title: 'Telangana Intermediate Board Portal (TGBIE)',
    provider: 'TGBIE',
    url: 'https://cgg.gov.in',
    isVerifiedOfficialPortal: true,
    focusArea: 'Telangana 10+2 MPC / BiPC',
    description: 'Official Telangana Intermediate syllabus, academic notices, and board information.',
  },
  {
    id: 'res-ap-bieap',
    title: 'Andhra Pradesh Intermediate Board Portal (BIEAP)',
    provider: 'BIEAP',
    url: 'https://apcfss.in',
    isVerifiedOfficialPortal: true,
    focusArea: 'Andhra Pradesh 10+2 MPC / BiPC',
    description: 'Official Andhra Pradesh Intermediate board circulars, curriculum, and student services.',
  },
  {
    id: 'res-khan',
    title: 'Khan Academy STEM Foundations',
    provider: 'Khan Academy (Free)',
    url: 'https://www.khanacademy.org',
    isVerifiedOfficialPortal: false,
    focusArea: 'Algebra, Calculus & Cell Biology',
    description: 'Self-paced practice problems to diagnose comfort levels in Class 10–12 Maths, Physics, and Biology.',
  },
];

export const SEVEN_DAY_MPC_BIPC_PLAN: SevenDayTask[] = [
  {
    day: 1,
    title: 'Audit Class 10 Math vs. Biology Curiosity',
    streamFocus: 'Both',
    practicalTask: 'Spend 30 minutes solving 5 quadratic/trigonometry problems and 30 minutes diagramming human circulatory/cell processes.',
    reflectionPrompt: 'Which 30-minute block felt energising rather than draining?',
  },
  {
    day: 2,
    title: 'Explore Logic & Computing Foundations (MPC Lens)',
    streamFocus: 'MPC',
    practicalTask: 'Write a simple rule-based flowchart or beginner Python script to calculate grade averages or unit conversions.',
    reflectionPrompt: 'Do you enjoy breaking problems into step-by-step logical rules?',
  },
  {
    day: 3,
    title: 'Explore Living Systems & Clinical Reasoning (BiPC Lens)',
    streamFocus: 'BiPC',
    practicalTask: 'Read one NCERT Class 11 Biology introductory chapter (Cell: The Unit of Life) and summarize 5 key mechanisms.',
    reflectionPrompt: 'Are you drawn to memorizing and connecting biological systems and terminology?',
  },
  {
    day: 4,
    title: 'Compare TG EAPCET, JEE Main & NEET-UG Pathways',
    streamFocus: 'Both',
    practicalTask: 'Review the Eligibility tab rules for MPC (Engineering), BiPC (Medicine/Agri/Pharma), and Biotech/Pharma crossover rules.',
    reflectionPrompt: 'Which entrance exam structure and 10+2 workload matches your study rhythm?',
  },
  {
    day: 5,
    title: 'Investigate the Biomedical / Biotech Bridge',
    streamFocus: 'Both',
    practicalTask: 'Research how computational tools (signal processing, DNA sequence search) connect engineering with healthcare.',
    reflectionPrompt: 'Does an interdisciplinary engineering + biology path appeal more than pure CS or pure medicine?',
  },
  {
    day: 6,
    title: 'Evaluate Polytechnic Diploma Backup Route',
    streamFocus: 'MPC',
    practicalTask: 'Review POLYCET 3-year Diploma -> ECET lateral entry to 2nd-year B.Tech to understand hands-on technical alternatives.',
    reflectionPrompt: 'Would a practical, early technical Diploma fit your learning style if needed?',
  },
  {
    day: 7,
    title: 'Family Review & Stream Shortlist',
    streamFocus: 'Both',
    practicalTask: 'Toggle Parent View and walk through your top 3 pathways, 7-day notes, and official portal verification checklist together.',
    reflectionPrompt: 'Which primary stream (MPC or BiPC) and backup route will you explore further in Week 2?',
  },
];

export const PROJECT_IDEAS: ProjectIdea[] = [
  {
    id: 'proj-stream-explorer',
    title: 'MPC vs. BiPC Subject Effort & Syllabus Mapper',
    stream: 'Computer Science & AI / Class 10 Bridge',
    difficulty: 'Beginner',
    problemStatement: 'Class 10 students struggle to compare weekly study hours and topic dependencies between 10+2 MPC and BiPC.',
    buildSteps: [
      'Collect official chapter lists from Class 11 NCERT Physics, Chemistry, Maths, and Biology.',
      'Build a structured JSON dataset mapping each chapter to prerequisite Class 10 topics.',
      'Create a clean interactive comparison table showing topic overlap in Physics & Chemistry.',
    ],
    deliverables: ['Structured syllabus dataset', 'Comparison view', 'Clear README documenting sources'],
  },
  {
    id: 'proj-bio-signal',
    title: 'Heart-Rate & Pulse Wave Educational Visualizer',
    stream: 'Biomedical / Biotechnology Engineering',
    difficulty: 'Intermediate',
    problemStatement: 'Bridge physics waveforms, Python/JS plotting, and human physiology in a single transparent student project.',
    buildSteps: [
      'Model synthetic resting vs. post-exercise pulse intervals using clean mathematical functions.',
      'Plot beats-per-minute variability clearly on an accessible chart.',
      'Document physiological assumptions and explicitly mark the output as educational/non-diagnostic.',
    ],
    deliverables: ['Interactive waveform chart', 'Parameter controls', 'Non-diagnostic disclaimer in README'],
  },
  {
    id: 'proj-clinical-flashcards',
    title: 'Spaced-Repetition Biology & Anatomy Concept Deck',
    stream: 'Medicine & Allied Health Sciences',
    difficulty: 'Beginner',
    problemStatement: 'BiPC learners need systematic recall for cellular pathways, taxonomy, and anatomical terms.',
    buildSteps: [
      'Author 30 verified NCERT-grounded concept cards with mechanism explanations.',
      'Implement a simple 3-tier confidence tracker (Review Soon / Familiar / Mastered).',
      'Export study session summaries locally without external servers.',
    ],
    deliverables: ['30 verified concept cards', 'Confidence tracker', 'Study guide README'],
  },
];

export const README_TEMPLATE = `# Project Title

> Educational student portfolio project built as part of my PathShaala AI roadmap.

## 1. Problem Statement
Describe the real student, engineering, or life-science problem this project explores in 2-3 clear sentences.

## 2. Scope & Non-Claims
- Clarify that this is a learning prototype (and non-diagnostic if health-related).
- List official syllabus or public documentation sources referenced.

## 3. Architecture & Tools Used
- Language / Framework:
- Core Data / Logic:
- Verification Method:

## 4. How to Run Locally
\`\`\`bash
npm install
npm run dev
\`\`\`

## 5. What I Learned & Next Improvements
- Key technical or domain concept mastered:
- Next milestone in my 8-stage roadmap:
`;

export const PORTFOLIO_CHECKLIST_ITEMS = [
  { id: 'pc-1', label: 'Clear problem statement written in plain language (no buzzwords)' },
  { id: 'pc-2', label: 'README includes setup instructions and explicit limitations/scope' },
  { id: 'pc-3', label: 'Data sources cited accurately without fabricated metrics or benchmarks' },
  { id: 'pc-4', label: 'Accessible UI or clean CLI output verified with sample test cases' },
  { id: 'pc-5', label: 'Code organized in modular files with zero hardcoded secrets' },
  { id: 'pc-6', label: 'Reviewed with a mentor, teacher, or parent using the showcase summary' },
];

export const OPPORTUNITIES_LIST: OpportunityItem[] = [
  {
    id: 'opp-tg-epass',
    title: 'Telangana ePASS Post-Matric Scholarship & Fee Reimbursement',
    category: 'Scholarships',
    stateScope: 'TG',
    sponsorOrPortal: 'Telangana ePASS (cgg.gov.in)',
    portalUrl: 'https://cgg.gov.in',
    isVerifiedOfficialPortal: true,
    verifiedFacts:
      'Post-matric scholarship and tuition fee reimbursement portal for eligible SC, ST, BC, EBC, Minority, and Disabled students in Telangana.',
    verificationRequiredItems: [
      'Current academic year fresh & renewal registration deadlines',
      'Category-specific income limits and institutional verification rules',
    ],
  },
  {
    id: 'opp-ap-jnanabhumi',
    title: 'AP Jnanabhumi (Post-Matric, Vidya Deevena & Vasathi Deevena)',
    category: 'Scholarships',
    stateScope: 'AP',
    sponsorOrPortal: 'AP Jnanabhumi (ap.gov.in)',
    portalUrl: 'https://ap.gov.in',
    isVerifiedOfficialPortal: true,
    verifiedFacts:
      'Official Andhra Pradesh scholarship and fee reimbursement portal covering Post-Matric Scholarships, Vidya Deevena, and Vasathi Deevena.',
    verificationRequiredItems: [
      'Active academic cycle application dates and eKYC schedule',
      'Program-specific eligibility thresholds and disbursement updates',
    ],
  },
  {
    id: 'opp-sih',
    title: 'Smart India Hackathon (SIH) — Student Innovation Track',
    category: 'Hackathons',
    stateScope: 'NATIONAL',
    sponsorOrPortal: 'Ministry of Education Innovation Cell',
    portalUrl: 'https://www.sih.gov.in',
    isVerifiedOfficialPortal: false,
    verifiedFacts:
      'National team-based problem-solving competition for college students across software and hardware themes.',
    verificationRequiredItems: [
      'Current edition problem statements, internal college hackathon dates, and team rules',
    ],
  },
  {
    id: 'opp-atl-tinkering',
    title: 'School & Junior College STEM Innovation Challenges',
    category: 'Hackathons',
    stateScope: 'NATIONAL',
    sponsorOrPortal: 'AIM / Vigyan Prasar Student Programs',
    portalUrl: 'https://aim.gov.in',
    isVerifiedOfficialPortal: false,
    verifiedFacts:
      'Encourages Class 10–12 students to prototype practical science, computing, and community engineering ideas.',
    verificationRequiredItems: [
      'Active submission window, age/class eligibility, and regional showcase schedule',
    ],
  },
  {
    id: 'opp-ias-summer',
    title: 'Summer Research Fellowship Program (Undergraduate Science & Engineering)',
    category: 'Research & Internships',
    stateScope: 'NATIONAL',
    sponsorOrPortal: 'Indian Academy of Sciences',
    portalUrl: 'https://www.ias.ac.in',
    isVerifiedOfficialPortal: false,
    verifiedFacts:
      'Supports undergraduate students in Life Sciences, Engineering, and Physical Sciences to work with faculty mentors.',
    verificationRequiredItems: [
      'Annual application window, academic transcript cutoffs, and selection announcements',
    ],
  },
  {
    id: 'opp-nptel-intern',
    title: 'Academic Lab & Open-Source Student Mentorships',
    category: 'Research & Internships',
    stateScope: 'NATIONAL',
    sponsorOrPortal: 'SWAYAM / NPTEL Partner Institutes',
    portalUrl: 'https://swayam.gov.in',
    isVerifiedOfficialPortal: false,
    verifiedFacts:
      'Provides pathways for top-performing course learners and degree students to explore research internships.',
    verificationRequiredItems: [
      'Course exam dates, eligibility criteria, and internship cycle openings',
    ],
  },
];

export const AGENT_TRACK_OPTIONS: AgentTrackOption[] = [
  {
    id: 'mpc-cs-ai',
    label: 'MPC -> Computer Science & AI Engineering',
    description: 'Focuses on 10+2 MPC, TG/AP EAPCET, JEE Main, and coding fundamentals.',
  },
  {
    id: 'bridge-biotech',
    label: 'MPC / BiPC Bridge -> Biomedical & Biotechnology',
    description: 'Focuses on quantitative biology, biotech crossover eligibility, and lab+code skills.',
  },
  {
    id: 'bipc-medicine',
    label: 'BiPC -> Medicine & Allied Health Sciences',
    description: 'Focuses on 10+2 BiPC, NEET-UG, and state Agriculture/Pharmacy counseling rules.',
  },
];

export const AGENT_WEEKLY_TASKS: AgentTask[] = [
  {
    id: 'w1-t1',
    week: 1,
    title: 'Verify official state & national portal requirements',
    actionDetail: 'Confirm required 10+2 subjects on your state EAPCET portal and NTA bulletin (nta.nic.in).',
  },
  {
    id: 'w1-t2',
    week: 1,
    title: 'Complete Days 1–4 of the 7-Day Exploration Plan',
    actionDetail: 'Log hands-on practice blocks across core Maths, Physics, and Biology concepts.',
  },
  {
    id: 'w1-t3',
    week: 1,
    title: 'Check missing profile fields & backup Diploma route',
    actionDetail: 'Review how skipped marks, budget, or category impact ePASS/Jnanabhumi and POLYCET->ECET backups.',
  },
  {
    id: 'w2-t1',
    week: 2,
    title: 'Draft Week 2 subject balance & mock diagnostic plan',
    actionDetail: 'Allocate focused weekly hours to your shortlisted stream without overcommitting.',
  },
  {
    id: 'w2-t2',
    week: 2,
    title: 'Start 1 Build & Showcase mini-project',
    actionDetail: 'Initialize a structured repository with the verified README template.',
  },
  {
    id: 'w2-t3',
    week: 2,
    title: 'Conduct Parent View checkpoint review',
    actionDetail: 'Share top 3 pathways, official portal URLs, and backup routes with your family.',
  },
];
