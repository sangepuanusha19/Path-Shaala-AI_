import { AlertCircle, ArrowRight, Compass, Info } from 'lucide-react';
import { computeTopPathways, getMissingFieldImpact } from '../data/pathwaysAndContent';
import { getRuleById } from '../data/verifiedRules';
import { DashboardTab, StudentProfile } from '../types';
import { SafeExternalLink, VerificationRequiredBadge, VerifiedBadge } from './Badges';

interface DiscoveryViewProps {
  profile: StudentProfile | null;
  onOpenOnboarding: () => void;
  onRunDemo: () => void;
  onJumpToTab: (tab: DashboardTab) => void;
}

export function DiscoveryView({
  profile,
  onOpenOnboarding,
  onRunDemo,
  onJumpToTab,
}: DiscoveryViewProps) {
  if (!profile) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <Compass className="mx-auto h-10 w-10 text-blue-700" aria-hidden="true" />
        <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
          No Student Profile Loaded Yet
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
          Start the guided onboarding to enter your education level, state (Telangana or Andhra Pradesh), and
          subject interests—or load the Class 10 Telangana MPC vs. BiPC demo instantly.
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
      </div>
    );
  }

  const pathways = computeTopPathways(profile);
  const { impacts } = getMissingFieldImpact(profile);

  return (
    <div className="space-y-6">
      {/* Non-Psychometric & Alignment Disclaimer */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Top 3 Interest- &amp; Goal-Aligned Pathways
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                These recommendations are <strong className="text-slate-900">interest- and goal-aligned only</strong>—they
                are <strong className="text-slate-900">not psychometric, aptitude-certified, or guaranteed</strong>.
                Confirm live cycle rules and cutoffs directly on the official portals below.
              </p>
            </div>
          </div>
          <VerificationRequiredBadge />
        </div>
      </div>

      {/* Missing / Skipped Field Impact Notice */}
      {impacts.length > 0 && (
        <div
          role="region"
          aria-label="Missing profile information notice"
          className="rounded-xl border border-amber-300 bg-amber-50/70 p-5"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-amber-950">
                Skipped Optional Fields — How This Affects Eligibility Checks
              </h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-amber-900">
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

      {/* Top 3 Pathways Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {pathways.map((pathway) => (
          <article
            key={pathway.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-blue-700 tabular-nums">
                  0{pathway.rank}. Pathway
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700">{pathway.streamTag}</span>
              </div>

              <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                {pathway.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {pathway.matchReason}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <h4 className="text-xs font-semibold text-slate-900">
                  Required Qualifications
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                  {pathway.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-4">
                <h4 className="text-xs font-semibold text-slate-900">
                  Alternative &amp; Backup Routes
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                  {pathway.alternativeRoutes.map((alt) => (
                    <li key={alt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                      <span>{alt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-200 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800">Official Portals</span>
                <VerifiedBadge />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                {pathway.verifiedPortalIds.map((pid) => {
                  const rule = getRuleById(pid);
                  if (!rule) return null;
                  return (
                    <SafeExternalLink
                      key={pid}
                      href={rule.portalUrl}
                      className="text-xs"
                      ariaLabel={`${rule.name} official portal (${rule.portalLabel})`}
                    >
                      {rule.name}
                    </SafeExternalLink>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Next Step Bridge */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
        <p className="text-sm text-slate-700">
          Compare subject rules side-by-side for {profile.state === 'TG' ? 'Telangana' : 'Andhra Pradesh'} and
          national entrance exams.
        </p>
        <button
          type="button"
          onClick={() => onJumpToTab('eligibility')}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 min-h-[40px]"
        >
          <span>Compare Eligibility Rules</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
