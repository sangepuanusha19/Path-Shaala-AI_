import { useMemo, useState } from 'react';
import { getMissingFieldImpact } from '../data/pathwaysAndContent';
import { VERIFIED_RULES } from '../data/verifiedRules';
import { StateCode, StudentProfile } from '../types';
import { SafeExternalLink, VerificationRequiredBadge, VerifiedBadge } from './Badges';

interface EligibilityViewProps {
  selectedState: StateCode;
  profile: StudentProfile | null;
}

export function EligibilityView({ selectedState, profile }: EligibilityViewProps) {
  const [scopeFilter, setScopeFilter] = useState<'ALL' | 'TG' | 'AP' | 'NATIONAL'>('ALL');
  const [streamFilter, setStreamFilter] = useState<'ALL' | 'MPC' | 'BiPC' | 'Class 10'>('ALL');

  const filteredRules = useMemo(() => {
    return VERIFIED_RULES.filter((rule) => {
      if (scopeFilter !== 'ALL' && rule.state !== scopeFilter) return false;
      if (streamFilter !== 'ALL' && !rule.streamTags.includes(streamFilter)) return false;
      return true;
    });
  }, [scopeFilter, streamFilter]);

  const missingInfo = profile ? getMissingFieldImpact(profile) : null;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Verified National &amp; {selectedState === 'TG' ? 'Telangana (TG)' : 'Andhra Pradesh (AP)'} Eligibility Matrix
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Facts and portal URLs below come strictly from verified official board and exam rules. Live exam dates,
              cutoffs, rank thresholds, and fee schedules are never estimated here.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <VerifiedBadge />
            <VerificationRequiredBadge />
          </div>
        </div>

        {/* Filters */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1" role="group" aria-label="Filter rules by region">
            {(
              [
                { id: 'ALL', label: 'All Portals' },
                { id: 'TG', label: 'Telangana (TG)' },
                { id: 'AP', label: 'Andhra Pradesh (AP)' },
                { id: 'NATIONAL', label: 'National (NTA)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScopeFilter(opt.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
                  scopeFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1" role="group" aria-label="Filter rules by stream">
            {(
              [
                { id: 'ALL', label: 'All Streams' },
                { id: 'MPC', label: 'MPC' },
                { id: 'BiPC', label: 'BiPC' },
                { id: 'Class 10', label: 'Class 10 / Diploma' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStreamFilter(opt.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
                  streamFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {missingInfo && missingInfo.impacts.length > 0 && (
        <div className="rounded-xl border border-amber-300 bg-amber-50/60 p-4 text-xs text-amber-950">
          <span className="font-semibold">Missing Profile Inputs ({missingInfo.missingFields.join(', ')}):</span>{' '}
          Subject marks, category-based scholarship qualification, and tuition budget checks remain unverified until
          you provide them or confirm directly on the official portal.
        </div>
      )}

      {/* Rules List */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredRules.map((rule) => {
          const isCurrentStateHighlight = rule.state === selectedState || rule.state === 'NATIONAL';
          return (
            <article
              key={rule.id}
              className={`flex flex-col justify-between rounded-xl border bg-white p-5 ${
                isCurrentStateHighlight ? 'border-slate-300' : 'border-slate-200 opacity-90'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-800">{rule.state}</span>
                    <span aria-hidden="true">·</span>
                    <span>{rule.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{rule.conductingBody}</span>
                  </div>
                  <VerifiedBadge />
                </div>

                <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                  {rule.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {rule.verifiedSummary}
                </p>

                <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">Qualifying Subjects: </span>
                  {rule.requiredSubjects}
                </div>

                {rule.alternativeOrLateralNote && (
                  <p className="mt-2.5 text-xs font-medium text-blue-800">
                    Lateral / Alternative Route: {rule.alternativeOrLateralNote}
                  </p>
                )}
              </div>

              <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                <div>
                  <VerificationRequiredBadge />
                  <ul className="mt-2 space-y-1 text-xs text-slate-600">
                    {rule.liveVerificationItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-600" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <SafeExternalLink
                    href={rule.portalUrl}
                    className="text-xs"
                    ariaLabel={`Verify ${rule.name} details on official portal ${rule.portalLabel}`}
                  >
                    Official Portal: {rule.portalLabel}
                  </SafeExternalLink>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredRules.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          No rules match the current filter combination. Reset filters to view all verified rules.
        </div>
      )}
    </div>
  );
}
