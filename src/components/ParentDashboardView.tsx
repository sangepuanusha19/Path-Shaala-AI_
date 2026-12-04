import { ArrowLeft, ShieldAlert } from 'lucide-react';
import {
  computeTopPathways,
  getMissingFieldImpact,
  getRoadmapStages,
  PORTFOLIO_CHECKLIST_ITEMS,
  SEVEN_DAY_MPC_BIPC_PLAN,
} from '../data/pathwaysAndContent';
import { getRuleById } from '../data/verifiedRules';
import { PersistedProgress, StateCode, StudentProfile } from '../types';
import { SafeExternalLink, VerificationRequiredBadge, VerifiedBadge } from './Badges';

interface ParentDashboardViewProps {
  profile: StudentProfile | null;
  selectedState: StateCode;
  progress: PersistedProgress;
  onExitParentView: () => void;
  onRunDemo: () => void;
  onOpenOnboarding: () => void;
}

export function ParentDashboardView({
  profile,
  selectedState,
  progress,
  onExitParentView,
  onRunDemo,
  onOpenOnboarding,
}: ParentDashboardViewProps) {
  const activeState = profile?.state ?? selectedState;
  const stages = getRoadmapStages(activeState);
  const allMilestones = stages.flatMap((s) => s.milestones);
  const milestonesDone = allMilestones.filter((m) => progress.completedMilestones[m.id]).length;
  const daysDone = SEVEN_DAY_MPC_BIPC_PLAN.filter((d) => progress.completedDays[d.day]).length;
  const portfolioDone = PORTFOLIO_CHECKLIST_ITEMS.filter(
    (item) => progress.completedPortfolioItems[item.id]
  ).length;

  if (!profile) {
    return (
      <section
        aria-label="Parent Dashboard"
        className="rounded-xl border border-slate-200 bg-white p-8 text-center"
      >
        <h2 className="font-display text-xl font-bold text-slate-900">
          Parent Summary View
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
          No student profile is currently active. Load the Telangana Class 10 demo or complete student
          onboarding to inspect top pathways, timelines, backup routes, and progress.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRunDemo}
            className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 min-h-[44px]"
          >
            Run Demo: Class 10 Student (Telangana – MPC vs. BiPC)
          </button>
          <button
            type="button"
            onClick={onOpenOnboarding}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[44px]"
          >
            Start Student Onboarding
          </button>
        </div>
      </section>
    );
  }

  const pathways = computeTopPathways(profile);
  const { impacts } = getMissingFieldImpact(profile);
  const polycetRule = getRuleById(activeState === 'TG' ? 'tg-polycet' : 'ap-polycet');
  const scholarshipRule = getRuleById(activeState === 'TG' ? 'tg-epass' : 'ap-jnanabhumi');

  return (
    <section aria-label="Parent Dashboard" className="space-y-6">
      {/* Parent Banner */}
      <div className="rounded-xl border border-blue-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-blue-700">
              Parent &amp; Guardian Summary · {activeState === 'TG' ? 'Telangana (TG)' : 'Andhra Pradesh (AP)'}
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
              Pathways, Timelines, Backup Routes &amp; Progress
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Plain-language overview designed for family decision-making. Recommendations are interest- and
              goal-aligned only (not psychometric or guaranteed).
            </p>
          </div>
          <button
            type="button"
            onClick={onExitParentView}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 min-h-[40px]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Student Workspace</span>
          </button>
        </div>

        {/* Overall Progress Counters */}
        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-xs font-medium text-slate-500">8-Stage Roadmap Progress</dt>
            <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900">
              {milestonesDone} / {allMilestones.length} milestones
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-xs font-medium text-slate-500">7-Day Exploration Tasks</dt>
            <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900">
              {daysDone} / 7 days
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-xs font-medium text-slate-500">Portfolio Checklist</dt>
            <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900">
              {portfolioDone} / {PORTFOLIO_CHECKLIST_ITEMS.length} items
            </dd>
          </div>
        </dl>
      </div>

      {/* Missing Info Notice for Parents */}
      {impacts.length > 0 && (
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-bold text-amber-950">
                Information Currently Skipped in Student Profile
              </h3>
              <ul className="mt-1.5 space-y-1 text-xs text-amber-900">
                {impacts.map((item) => (
                  <li key={item.field}>
                    <span className="font-semibold">{item.field}:</span> {item.effect}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Top 3 Pathways Summary */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Top 3 Pathways Under Consideration
          </h3>
          <VerifiedBadge />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {pathways.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                Option 0{p.rank} · {p.streamTag}
              </div>
              <h4 className="mt-1 font-display text-base font-bold text-slate-900">{p.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{p.matchReason}</p>
              <div className="mt-3 border-t border-slate-200 pt-2.5 text-xs text-slate-700">
                <span className="font-semibold">Key Requirement: </span>
                {p.qualifications[0]}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timelines & Backup Routes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              8-Stage Timeline Overview
            </h3>
            <VerificationRequiredBadge />
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Check official portals directly for exact exam registration windows and counseling schedules.
          </p>
          <ol className="mt-4 space-y-2.5">
            {stages.map((stage) => {
              const done = stage.milestones.filter((m) => progress.completedMilestones[m.id]).length;
              return (
                <li
                  key={stage.id}
                  className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-mono font-semibold text-slate-500 tabular-nums">
                      0{stage.stageNumber}.{' '}
                    </span>
                    <span className="font-semibold text-slate-900">{stage.title}</span>
                    <span className="text-slate-500"> · {stage.timeframeLabel}</span>
                  </div>
                  <span className="font-mono font-semibold tabular-nums text-slate-700">
                    {done}/{stage.milestones.length}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Verified Backup Routes &amp; State Support
            </h3>
            <VerifiedBadge />
          </div>

          {polycetRule && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-bold text-slate-900">{polycetRule.name}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {polycetRule.verifiedSummary}
              </p>
              <div className="mt-2.5">
                <SafeExternalLink href={polycetRule.portalUrl} className="text-xs">
                  Verify on {polycetRule.portalLabel}
                </SafeExternalLink>
              </div>
            </div>
          )}

          {scholarshipRule && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-bold text-slate-900">{scholarshipRule.name}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {scholarshipRule.verifiedSummary}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <SafeExternalLink href={scholarshipRule.portalUrl} className="text-xs">
                  Verify on {scholarshipRule.portalLabel}
                </SafeExternalLink>
                <VerificationRequiredBadge />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
