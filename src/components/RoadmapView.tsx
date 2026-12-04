import { CheckCircle2, Circle } from 'lucide-react';
import { useState } from 'react';
import { getRoadmapStages } from '../data/pathwaysAndContent';
import { getRuleById } from '../data/verifiedRules';
import { StateCode } from '../types';
import { SafeExternalLink, VerificationRequiredBadge, VerifiedBadge } from './Badges';

interface RoadmapViewProps {
  selectedState: StateCode;
  completedMilestones: Record<string, boolean>;
  onToggleMilestone: (milestoneId: string) => void;
  storageConsented: boolean;
}

export function RoadmapView({
  selectedState,
  completedMilestones,
  onToggleMilestone,
  storageConsented,
}: RoadmapViewProps) {
  const stages = getRoadmapStages(selectedState);
  const [activeStageId, setActiveStageId] = useState<string>(stages[0].id);

  const allMilestones = stages.flatMap((s) => s.milestones);
  const totalCount = allMilestones.length;
  const completedCount = allMilestones.filter((m) => completedMilestones[m.id]).length;
  const overallPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0];

  return (
    <div className="space-y-6">
      {/* Header & Overall Progress */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Interactive 8-Stage Progression Roadmap ({selectedState})
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Track milestones from Class 10 through Intermediate/Diploma, Entrance Exams, Degree, Skills,
              Projects, Opportunities, and First Job.
            </p>
          </div>
          <div className="text-right">
            <div className="font-mono text-2xl font-bold tabular-nums text-slate-900">
              {overallPercent}%
            </div>
            <div className="font-mono text-xs tabular-nums text-slate-500">
              {completedCount} of {totalCount} milestones completed
            </div>
          </div>
        </div>

        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
          <div
            className="h-full rounded-full bg-blue-700 transition-all duration-200"
            style={{ width: `${overallPercent}%` }}
          />
        </div>

        {!storageConsented && (
          <p className="mt-3 text-xs text-slate-500">
            Session-only mode: Milestone progress is active in memory and will not persist after closing unless
            storage consent is enabled in Profile Setup.
          </p>
        )}
      </div>

      {/* 8-Stage Stepper Strip */}
      <div
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8"
        role="tablist"
        aria-label="Eight roadmap stages"
      >
        {stages.map((stage) => {
          const doneInStage = stage.milestones.filter((m) => completedMilestones[m.id]).length;
          const totalInStage = stage.milestones.length;
          const isActive = stage.id === activeStage.id;
          const isComplete = doneInStage === totalInStage && totalInStage > 0;

          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveStageId(stage.id)}
              className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-colors min-h-[82px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isActive
                  ? 'border-blue-700 bg-blue-50/70'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-500">
                  0{stage.stageNumber}
                </span>
                {isComplete ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-label="Stage completed" />
                ) : (
                  <span className="font-mono text-[11px] tabular-nums text-slate-500">
                    {doneInStage}/{totalInStage}
                  </span>
                )}
              </div>
              <div className="mt-2 font-display text-xs font-bold text-slate-900 leading-snug">
                {stage.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail & Checkboxes */}
      <div className="rounded-xl border border-slate-200 bg-white p-6" role="tabpanel">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs font-medium text-slate-500">
              Stage {activeStage.stageNumber} of 8 · {activeStage.timeframeLabel}
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
              {activeStage.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{activeStage.summary}</p>
          </div>
          {activeStage.stageNumber === 3 && <VerificationRequiredBadge />}
        </div>

        <ul className="mt-5 space-y-3">
          {activeStage.milestones.map((milestone) => {
            const checked = Boolean(completedMilestones[milestone.id]);
            const portal = milestone.verifiedPortalId ? getRuleById(milestone.verifiedPortalId) : undefined;

            return (
              <li
                key={milestone.id}
                className={`rounded-xl border p-4 transition-colors ${
                  checked ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    aria-label={milestone.label}
                    onClick={() => onToggleMilestone(milestone.id)}
                    className="mt-0.5 shrink-0 text-slate-500 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    {checked ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-400" aria-hidden="true" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div
                      onClick={() => onToggleMilestone(milestone.id)}
                      className={`cursor-pointer text-sm font-semibold ${
                        checked ? 'text-emerald-950 line-through' : 'text-slate-900'
                      }`}
                    >
                      {milestone.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {milestone.detail}
                    </p>
                    {portal && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <VerifiedBadge />
                        <SafeExternalLink
                          href={portal.portalUrl}
                          className="text-xs"
                          ariaLabel={`Open ${portal.name} portal (${portal.portalLabel})`}
                        >
                          {portal.name} ({portal.portalLabel})
                        </SafeExternalLink>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
