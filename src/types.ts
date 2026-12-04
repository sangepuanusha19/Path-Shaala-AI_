export type StateCode = 'TG' | 'AP';

export type EducationLevel =
  | 'class10'
  | 'inter_mpc'
  | 'inter_bipc'
  | 'diploma'
  | 'ug';

export type DashboardTab =
  | 'discovery'
  | 'eligibility'
  | 'roadmap'
  | 'upskill'
  | 'showcase'
  | 'opportunities'
  | 'agent'
  | 'portals';

export interface StudentMarks {
  overallPercent: string;
  mathMarks: string;
  physicsMarks: string;
  biologyMarks: string;
  skipped: boolean;
}

export interface SubjectInterests {
  math: number; // 1 to 5
  physics: number; // 1 to 5
  biology: number; // 1 to 5
  computing: number; // 1 to 5
}

export interface StudentProfile {
  educationLevel: EducationLevel;
  state: StateCode;
  marks: StudentMarks;
  interests: SubjectInterests;
  goals: string[];
  budget: string | null;
  category: string | null;
  collegePreference: string | null;
  isDemo: boolean;
}

export interface ConsentState {
  storageConsent: boolean;
  agentConsent: boolean;
}

export interface VerifiedRule {
  id: string;
  name: string;
  state: StateCode | 'NATIONAL';
  category: 'Entrance Exam' | 'Diploma & Lateral Entry' | 'Scholarship Portal' | 'Intermediate Board';
  conductingBody: string;
  portalUrl: string;
  portalLabel: string;
  requiredSubjects: string;
  verifiedSummary: string;
  alternativeOrLateralNote?: string;
  streamTags: ('MPC' | 'BiPC' | 'Class 10' | 'Diploma')[];
  liveVerificationItems: string[];
}

export interface CareerPathway {
  id: string;
  rank: number;
  title: string;
  streamTag: 'MPC' | 'MPC / BiPC Bridge' | 'BiPC';
  matchReason: string;
  qualifications: string[];
  alternativeRoutes: string[];
  verifiedPortalIds: string[];
  missingFieldNotes: string[];
}

export interface RoadmapMilestone {
  id: string;
  label: string;
  detail: string;
  verifiedPortalId?: string;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  title: string;
  timeframeLabel: string;
  summary: string;
  milestones: RoadmapMilestone[];
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  url: string;
  isVerifiedOfficialPortal: boolean;
  focusArea: string;
  description: string;
}

export interface SevenDayTask {
  day: number;
  title: string;
  streamFocus: 'MPC' | 'BiPC' | 'Both';
  practicalTask: string;
  reflectionPrompt: string;
}

export interface ProjectIdea {
  id: string;
  title: string;
  stream: string;
  difficulty: 'Beginner' | 'Intermediate';
  problemStatement: string;
  buildSteps: string[];
  deliverables: string[];
}

export interface OpportunityItem {
  id: string;
  title: string;
  category: 'Scholarships' | 'Hackathons' | 'Research & Internships';
  stateScope: StateCode | 'NATIONAL';
  sponsorOrPortal: string;
  portalUrl: string;
  isVerifiedOfficialPortal: boolean;
  verifiedFacts: string;
  verificationRequiredItems: string[];
}

export interface AgentTask {
  id: string;
  week: 1 | 2;
  title: string;
  actionDetail: string;
}

export interface AgentTrackOption {
  id: string;
  label: string;
  description: string;
}

export interface PersistedProgress {
  completedMilestones: Record<string, boolean>;
  completedDays: Record<number, boolean>;
  completedPortfolioItems: Record<string, boolean>;
}

export interface AgentState {
  activeTrackId: string;
  completedWeek1Tasks: Record<string, boolean>;
  completedWeek2Tasks: Record<string, boolean>;
  triggeredOutputs: Record<string, string>;
}
