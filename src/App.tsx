import { Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CareerAgentView } from './components/CareerAgentView';
import { DiscoveryView } from './components/DiscoveryView';
import { EligibilityView } from './components/EligibilityView';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OnboardingModal } from './components/OnboardingModal';
import { OpportunitiesView } from './components/OpportunitiesView';
import { ParentDashboardView } from './components/ParentDashboardView';
import { PortalsDirectoryView } from './components/PortalsDirectoryView';
import { RoadmapView } from './components/RoadmapView';
import { ShowcaseView } from './components/ShowcaseView';
import { UpskillView } from './components/UpskillView';
import { DEMO_PROFILE } from './data/pathwaysAndContent';
import {
  AgentState,
  ConsentState,
  DashboardTab,
  PersistedProgress,
  StateCode,
  StudentProfile,
} from './types';
import {
  DEFAULT_AGENT_STATE,
  DEFAULT_PROGRESS,
  deleteAllProfileData,
  loadConsentedState,
  persistAgentState,
  persistConsent,
  persistProfileAndProgress,
} from './utils/storage';

const DASHBOARD_TABS: { id: DashboardTab; label: string }[] = [
  { id: 'discovery', label: 'Career Discovery' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'roadmap', label: '8-Stage Roadmap' },
  { id: 'upskill', label: 'Learn & Upskill' },
  { id: 'showcase', label: 'Build & Showcase' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'agent', label: 'Career Agent' },
  { id: 'portals', label: 'Support Portals' },
];

export default function App() {
  const [initialState] = useState(() => loadConsentedState());

  const [consent, setConsent] = useState<ConsentState>(initialState.consent);
  const [profile, setProfile] = useState<StudentProfile | null>(initialState.profile);
  const [selectedState, setSelectedState] = useState<StateCode>(
    initialState.profile?.state ?? 'TG'
  );
  const [progress, setProgress] = useState<PersistedProgress>(initialState.progress);
  const [agentState, setAgentState] = useState<AgentState>(initialState.agentState);

  const [activeTab, setActiveTab] = useState<DashboardTab>('discovery');
  const [parentView, setParentView] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(initialState.error);

  // Sync profile & progress only when storageConsent is explicitly granted
  useEffect(() => {
    if (!consent.storageConsent) return;
    const res = persistProfileAndProgress(profile, progress, consent);
    if (!res.ok && res.error) {
      setStorageError(res.error);
    }
  }, [profile, progress, consent]);

  // Sync Career Agent state only when agentConsent is explicitly granted
  useEffect(() => {
    if (!consent.agentConsent) return;
    const res = persistAgentState(agentState, consent);
    if (!res.ok && res.error) {
      setStorageError(res.error);
    }
  }, [agentState, consent]);

  const handleStateSwitch = (nextState: StateCode) => {
    setSelectedState(nextState);
    if (profile) {
      setProfile((prev) => (prev ? { ...prev, state: nextState } : prev));
    }
  };

  const handleRunDemo = () => {
    setStorageError(null);
    setIsTransitioning(true);
    setProfile({ ...DEMO_PROFILE });
    setSelectedState('TG');
    setParentView(false);
    setActiveTab('discovery');
    window.setTimeout(() => {
      setIsTransitioning(false);
    }, 150);
  };

  const handleSaveProfile = (nextProfile: StudentProfile, nextConsent: ConsentState) => {
    setStorageError(null);
    const consentResult = persistConsent(nextConsent);
    if (!consentResult.ok && consentResult.error) {
      setStorageError(consentResult.error);
    }
    setConsent(nextConsent);
    setProfile(nextProfile);
    setSelectedState(nextProfile.state);

    if (nextConsent.storageConsent) {
      const saveRes = persistProfileAndProgress(nextProfile, progress, nextConsent);
      if (!saveRes.ok && saveRes.error) setStorageError(saveRes.error);
    }
    if (nextConsent.agentConsent) {
      const agentRes = persistAgentState(agentState, nextConsent);
      if (!agentRes.ok && agentRes.error) setStorageError(agentRes.error);
    }
  };

  const handleDeleteAllData = () => {
    const res = deleteAllProfileData();
    if (!res.ok && res.error) {
      setStorageError(res.error);
      return;
    }
    setStorageError(null);
    setConsent({ storageConsent: false, agentConsent: false });
    setProfile(null);
    setProgress({ ...DEFAULT_PROGRESS });
    setAgentState({ ...DEFAULT_AGENT_STATE });
    setParentView(false);
  };

  const handleToggleMilestone = (milestoneId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedMilestones: {
        ...prev.completedMilestones,
        [milestoneId]: !prev.completedMilestones[milestoneId],
      },
    }));
  };

  const handleToggleDay = (day: number) => {
    setProgress((prev) => ({
      ...prev,
      completedDays: {
        ...prev.completedDays,
        [day]: !prev.completedDays[day],
      },
    }));
  };

  const handleTogglePortfolioItem = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      completedPortfolioItems: {
        ...prev.completedPortfolioItems,
        [id]: !prev.completedPortfolioItems[id],
      },
    }));
  };

  const handleSetAgentConsent = (enabled: boolean) => {
    const nextConsent: ConsentState = { ...consent, agentConsent: enabled };
    const res = persistConsent(nextConsent);
    if (!res.ok && res.error) {
      setStorageError(res.error);
      return;
    }
    setConsent(nextConsent);
    if (!enabled) {
      setAgentState({ ...DEFAULT_AGENT_STATE });
    }
  };

  const handleToggleWeekTask = (week: 1 | 2, taskId: string) => {
    setAgentState((prev) => {
      if (week === 1) {
        return {
          ...prev,
          completedWeek1Tasks: {
            ...prev.completedWeek1Tasks,
            [taskId]: !prev.completedWeek1Tasks[taskId],
          },
        };
      }
      return {
        ...prev,
        completedWeek2Tasks: {
          ...prev.completedWeek2Tasks,
          [taskId]: !prev.completedWeek2Tasks[taskId],
        },
      };
    });
  };

  const handleSwitchTrack = (newTrackId: string) => {
    setAgentState((prev) => ({
      ...prev,
      activeTrackId: newTrackId,
      triggeredOutputs: {},
    }));
  };

  const handleRunWeek2Trigger = (triggerId: string, outputText: string) => {
    setAgentState((prev) => ({
      ...prev,
      triggeredOutputs: {
        ...prev.triggeredOutputs,
        [triggerId]: outputText,
      },
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onSelectTab={(tab) => {
          setParentView(false);
          setActiveTab(tab);
        }}
        onOpenOnboarding={() => setOnboardingOpen(true)}
        hasProfile={Boolean(profile)}
      />

      <main className="flex-1">
        <HeroSection
          selectedState={selectedState}
          onChangeState={handleStateSwitch}
          parentView={parentView}
          onToggleParentView={() => setParentView((prev) => !prev)}
          onRunDemo={handleRunDemo}
          onOpenOnboarding={() => setOnboardingOpen(true)}
          isDemoActive={Boolean(profile?.isDemo)}
        />

        <div id="dashboard-workspace" className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
          {storageError && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-900"
            >
              Storage notice: {storageError}
            </div>
          )}

          {isTransitioning ? (
            <div
              aria-busy="true"
              aria-label="Loading demo workspace"
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="h-5 w-48 animate-pulse rounded bg-slate-200" />
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="h-48 animate-pulse rounded-xl bg-slate-100" />
                <div className="h-48 animate-pulse rounded-xl bg-slate-100" />
                <div className="h-48 animate-pulse rounded-xl bg-slate-100" />
              </div>
            </div>
          ) : parentView ? (
            <ParentDashboardView
              profile={profile}
              selectedState={selectedState}
              progress={progress}
              onExitParentView={() => setParentView(false)}
              onRunDemo={handleRunDemo}
              onOpenOnboarding={() => setOnboardingOpen(true)}
            />
          ) : (
            <div className="space-y-6">
              {/* Interactive Dashboard Tabs */}
              <div
                role="tablist"
                aria-label="PathShaala AI Dashboard Modules"
                className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5"
              >
                {DASHBOARD_TABS.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        selected
                          ? 'bg-blue-700 text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Dashboard Panel */}
              <div role="tabpanel">
                {activeTab === 'discovery' && (
                  <DiscoveryView
                    profile={profile}
                    onOpenOnboarding={() => setOnboardingOpen(true)}
                    onRunDemo={handleRunDemo}
                    onJumpToTab={setActiveTab}
                  />
                )}
                {activeTab === 'eligibility' && (
                  <EligibilityView selectedState={selectedState} profile={profile} />
                )}
                {activeTab === 'roadmap' && (
                  <RoadmapView
                    selectedState={selectedState}
                    completedMilestones={progress.completedMilestones}
                    onToggleMilestone={handleToggleMilestone}
                    storageConsented={consent.storageConsent}
                  />
                )}
                {activeTab === 'upskill' && (
                  <UpskillView
                    profile={profile}
                    completedDays={progress.completedDays}
                    onToggleDay={handleToggleDay}
                  />
                )}
                {activeTab === 'showcase' && (
                  <ShowcaseView
                    completedPortfolioItems={progress.completedPortfolioItems}
                    onTogglePortfolioItem={handleTogglePortfolioItem}
                  />
                )}
                {activeTab === 'opportunities' && (
                  <OpportunitiesView selectedState={selectedState} />
                )}
                {activeTab === 'agent' && (
                  <CareerAgentView
                    selectedState={selectedState}
                    agentConsent={consent.agentConsent}
                    onSetAgentConsent={handleSetAgentConsent}
                    agentState={agentState}
                    onToggleWeekTask={handleToggleWeekTask}
                    onSwitchTrack={handleSwitchTrack}
                    onRunWeek2Trigger={handleRunWeek2Trigger}
                  />
                )}
                {activeTab === 'portals' && (
                  <PortalsDirectoryView selectedState={selectedState} />
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <div className="space-y-1">
            <div className="font-display text-sm font-bold text-slate-900">PathShaala AI</div>
            <p className="text-xs text-slate-500">
              Telangana &amp; Andhra Pradesh Career Planning · Interest- and goal-aligned guidance only; verify
              live cycle notices on official portals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setParentView(false);
                setActiveTab('portals');
              }}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2"
            >
              Official Portals
            </button>
            <button
              type="button"
              onClick={handleDeleteAllData}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 min-h-[36px]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete My Profile Data</span>
            </button>
          </div>
        </div>
      </footer>

      <OnboardingModal
        isOpen={onboardingOpen}
        initialProfile={profile}
        initialConsent={consent}
        defaultState={selectedState}
        onClose={() => setOnboardingOpen(false)}
        onSaveProfile={handleSaveProfile}
        onDeleteAllData={handleDeleteAllData}
      />
    </div>
  );
}
