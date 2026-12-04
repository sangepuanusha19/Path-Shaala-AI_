import { AgentState, ConsentState, PersistedProgress, StudentProfile } from '../types';

export const STORAGE_KEYS = {
  CONSENT: 'pathshaala_consent_v1',
  PROFILE: 'pathshaala_profile_v1',
  PROGRESS: 'pathshaala_progress_v1',
  AGENT: 'pathshaala_agent_v1',
} as const;

export const DEFAULT_PROGRESS: PersistedProgress = {
  completedMilestones: {},
  completedDays: {},
  completedPortfolioItems: {},
};

export const DEFAULT_AGENT_STATE: AgentState = {
  activeTrackId: 'mpc-cs-ai',
  completedWeek1Tasks: {},
  completedWeek2Tasks: {},
  triggeredOutputs: {},
};

export interface LoadedAppState {
  consent: ConsentState;
  profile: StudentProfile | null;
  progress: PersistedProgress;
  agentState: AgentState;
  error: string | null;
}

export function loadConsentedState(): LoadedAppState {
  try {
    const rawConsent = window.localStorage.getItem(STORAGE_KEYS.CONSENT);
    const consent: ConsentState = rawConsent
      ? (JSON.parse(rawConsent) as ConsentState)
      : { storageConsent: false, agentConsent: false };

    let profile: StudentProfile | null = null;
    let progress: PersistedProgress = { ...DEFAULT_PROGRESS };
    let agentState: AgentState = { ...DEFAULT_AGENT_STATE };

    if (consent.storageConsent) {
      const rawProfile = window.localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (rawProfile) {
        profile = JSON.parse(rawProfile) as StudentProfile;
      }
      const rawProgress = window.localStorage.getItem(STORAGE_KEYS.PROGRESS);
      if (rawProgress) {
        progress = { ...DEFAULT_PROGRESS, ...(JSON.parse(rawProgress) as Partial<PersistedProgress>) };
      }
    }

    if (consent.agentConsent) {
      const rawAgent = window.localStorage.getItem(STORAGE_KEYS.AGENT);
      if (rawAgent) {
        agentState = { ...DEFAULT_AGENT_STATE, ...(JSON.parse(rawAgent) as Partial<AgentState>) };
      }
    }

    return { consent, profile, progress, agentState, error: null };
  } catch (err) {
    return {
      consent: { storageConsent: false, agentConsent: false },
      profile: null,
      progress: { ...DEFAULT_PROGRESS },
      agentState: { ...DEFAULT_AGENT_STATE },
      error: err instanceof Error ? err.message : 'Unable to read saved browser storage.',
    };
  }
}

export function persistConsent(consent: ConsentState): { ok: boolean; error?: string } {
  try {
    if (!consent.storageConsent && !consent.agentConsent) {
      window.localStorage.removeItem(STORAGE_KEYS.CONSENT);
    } else {
      window.localStorage.setItem(STORAGE_KEYS.CONSENT, JSON.stringify(consent));
    }

    if (!consent.storageConsent) {
      window.localStorage.removeItem(STORAGE_KEYS.PROFILE);
      window.localStorage.removeItem(STORAGE_KEYS.PROGRESS);
    }
    if (!consent.agentConsent) {
      window.localStorage.removeItem(STORAGE_KEYS.AGENT);
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed to update consent preferences.' };
  }
}

export function persistProfileAndProgress(
  profile: StudentProfile | null,
  progress: PersistedProgress,
  consent: ConsentState
): { ok: boolean; error?: string } {
  if (!consent.storageConsent) {
    // Strictly do not save profile or progress when consent is off
    return { ok: true };
  }
  try {
    if (profile) {
      window.localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    }
    window.localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed to save profile data.' };
  }
}

export function persistAgentState(
  agentState: AgentState,
  consent: ConsentState
): { ok: boolean; error?: string } {
  if (!consent.agentConsent) {
    // Strictly do not save agent state when agent consent is off
    return { ok: true };
  }
  try {
    window.localStorage.setItem(STORAGE_KEYS.AGENT, JSON.stringify(agentState));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed to save Career Agent state.' };
  }
}

export function deleteAllProfileData(): { ok: boolean; error?: string } {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.CONSENT);
    window.localStorage.removeItem(STORAGE_KEYS.PROFILE);
    window.localStorage.removeItem(STORAGE_KEYS.PROGRESS);
    window.localStorage.removeItem(STORAGE_KEYS.AGENT);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Failed to delete saved profile data.' };
  }
}
