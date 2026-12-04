import { CheckCircle2, Circle, Lock, ShieldAlert, Sparkles, Unlock } from 'lucide-react';
import { useState } from 'react';
import { AGENT_TRACK_OPTIONS, AGENT_WEEKLY_TASKS } from '../data/pathwaysAndContent';
import { AgentState, StateCode } from '../types';
import { VerificationRequiredBadge, VerifiedBadge } from './Badges';

interface CareerAgentViewProps {
  selectedState: StateCode;
  agentConsent: boolean;
  onSetAgentConsent: (enabled: boolean) => void;
  agentState: AgentState;
  onToggleWeekTask: (week: 1 | 2, taskId: string) => void;
  onSwitchTrack: (newTrackId: string) => void;
  onRunWeek2Trigger: (triggerId: string, outputText: string) => void;
}

export function CareerAgentView({
  selectedState,
  agentConsent,
  onSetAgentConsent,
  agentState,
  onToggleWeekTask,
  onSwitchTrack,
  onRunWeek2Trigger,
}: CareerAgentViewProps) {
  const [pendingTrackId, setPendingTrackId] = useState<string | null>(null);

  const week1Tasks = AGENT_WEEKLY_TASKS.filter((t) => t.week === 1);
  const week2Tasks = AGENT_WEEKLY_TASKS.filter((t) => t.week === 2);

  const week1CompletedCount = week1Tasks.filter(
    (t) => agentState.completedWeek1Tasks[t.id]
  ).length;
  const allWeek1Complete = week1CompletedCount === week1Tasks.length;

  const activeTrack =
    AGENT_TRACK_OPTIONS.find((t) => t.id === agentState.activeTrackId) ?? AGENT_TRACK_OPTIONS[0];
  const pendingTrack = pendingTrackId
    ? AGENT_TRACK_OPTIONS.find((t) => t.id === pendingTrackId) ?? null
    : null;

  const handleConfirmTrackSwitch = () => {
    if (pendingTrackId) {
      onSwitchTrack(pendingTrackId);
      setPendingTrackId(null);
    }
  };

  if (!agentConsent) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8">
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-6 w-6 text-blue-700 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              Consent-Gated Weekly Career Agent
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            The Weekly Career Agent is paused until you grant explicit, separate consent. When enabled, it tracks
            your Week 1 and Week 2 action checklists, gates Week 2 interactive triggers behind Week 1 completion,
            and asks for confirmation before switching tracks.
          </p>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
            Privacy guarantee: Enabling the Career Agent is separate from general profile storage consent. You can
            revoke consent or delete all saved data at any time.
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onSetAgentConsent(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Enable Weekly Career Agent (Grant Separate Consent)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Track Selector */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Weekly Career Agent ({selectedState})
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Active Track: <strong className="text-slate-900">{activeTrack.label}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSetAgentConsent(false)}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[38px]"
          >
            Pause &amp; Revoke Agent Consent
          </button>
        </div>

        <div className="mt-4">
          <div className="text-xs font-semibold text-slate-800">
            Switch Focus Track (Confirmation Required)
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-3">
            {AGENT_TRACK_OPTIONS.map((track) => {
              const isCurrent = track.id === agentState.activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    if (!isCurrent) setPendingTrackId(track.id);
                  }}
                  aria-pressed={isCurrent}
                  className={`rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isCurrent
                      ? 'border-blue-700 bg-blue-50 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-bold">{track.label}</div>
                  <p className="mt-1 text-xs text-slate-600">{track.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Week 1 & Week 2 Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Week 1 */}
        <section className="rounded-xl border border-slate-200 bg-white p-6" aria-labelledby="week1-heading">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 id="week1-heading" className="font-display text-base font-bold text-slate-900">
              Week 1 Foundation Checklist
            </h3>
            <span className="font-mono text-xs font-semibold tabular-nums text-blue-700">
              {week1CompletedCount} / {week1Tasks.length} complete
            </span>
          </div>

          <ul className="mt-4 space-y-3">
            {week1Tasks.map((task) => {
              const checked = Boolean(agentState.completedWeek1Tasks[task.id]);
              return (
                <li key={task.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onToggleWeekTask(1, task.id)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      checked ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{task.title}</div>
                      <p className="mt-1 text-xs text-slate-600">{task.actionDetail}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Week 2 (Strictly Gated) */}
        <section
          className={`rounded-xl border p-6 ${
            allWeek1Complete ? 'border-slate-200 bg-white' : 'border-slate-200 bg-slate-50'
          }`}
          aria-labelledby="week2-heading"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
            <div className="flex items-center gap-2">
              {allWeek1Complete ? (
                <Unlock className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4 text-slate-500" aria-hidden="true" />
              )}
              <h3 id="week2-heading" className="font-display text-base font-bold text-slate-900">
                Week 2 Planning &amp; Interactive Triggers
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-600">
              {allWeek1Complete ? 'Unlocked' : 'Locked'}
            </span>
          </div>

          {!allWeek1Complete ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
              <Lock className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-slate-900">
                Week 2 Unlocks After All Week 1 Tasks Are Complete
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Complete the remaining {week1Tasks.length - week1CompletedCount} Week 1 task(s) to unlock Week 2
                milestones and interactive planning triggers.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-5">
              <ul className="space-y-2.5">
                {week2Tasks.map((task) => {
                  const checked = Boolean(agentState.completedWeek2Tasks[task.id]);
                  return (
                    <li key={task.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleWeekTask(2, task.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                          checked
                            ? 'border-emerald-200 bg-emerald-50/40'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                        )}
                        <div>
                          <div className="text-xs font-semibold text-slate-900">{task.title}</div>
                          <p className="mt-0.5 text-xs text-slate-600">{task.actionDetail}</p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Interactive Week 2 Triggers */}
              <div className="border-t border-slate-100 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">Interactive Week 2 Triggers</span>
                  <VerifiedBadge />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onRunWeek2Trigger(
                        'stream-brief',
                        `[${activeTrack.label}] Stream Verification Brief (${selectedState}): Confirm ${
                          selectedState === 'TG' ? 'TG EAPCET (tgche.ac.in)' : 'AP EAPCET (ap.gov.in)'
                        } subject group requirements (10+2 MPC for Engineering; BiPC for Agriculture/Pharmacy) and check NTA bulletins (nta.nic.in).`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 min-h-[38px]"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Generate Stream Comparison Brief</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onRunWeek2Trigger(
                        'parent-checkpoint',
                        `Parent Checkpoint Ready (${selectedState}): Review backup Diploma route (${
                          selectedState === 'TG'
                            ? 'TG POLYCET -> TG ECET at tgche.ac.in'
                            : 'AP POLYCET -> AP ECET at polycetap.nic.in'
                        }) and scholarship portal (${
                          selectedState === 'TG' ? 'Telangana ePASS at cgg.gov.in' : 'AP Jnanabhumi at ap.gov.in'
                        }).`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 min-h-[38px]"
                  >
                    <span>Prepare Parent Weekly Checkpoint</span>
                  </button>
                </div>

                {Object.entries(agentState.triggeredOutputs).length > 0 && (
                  <div className="mt-3 space-y-2">
                    {Object.entries(agentState.triggeredOutputs).map(([key, text]) => (
                      <div
                        key={key}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800"
                      >
                        <div>{text}</div>
                        <div className="mt-2">
                          <VerificationRequiredBadge />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Track Switch Confirmation Modal */}
      {pendingTrack && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="track-switch-title"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 id="track-switch-title" className="font-display text-lg font-bold text-slate-900">
              Confirm Track Switch
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Switch your Career Agent focus from <strong className="text-slate-900">{activeTrack.label}</strong> to{' '}
              <strong className="text-slate-900">{pendingTrack.label}</strong>? Existing Week 2 trigger outputs
              will refresh for the new track.
            </p>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingTrackId(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[40px]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmTrackSwitch}
                className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 min-h-[40px]"
              >
                Confirm Switch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
