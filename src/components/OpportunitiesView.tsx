import { useMemo, useState } from 'react';
import { OPPORTUNITIES_LIST } from '../data/pathwaysAndContent';
import { StateCode } from '../types';
import { SafeExternalLink, VerificationRequiredBadge, VerifiedBadge } from './Badges';

interface OpportunitiesViewProps {
  selectedState: StateCode;
}

export function OpportunitiesView({ selectedState }: OpportunitiesViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<
    'ALL' | 'Scholarships' | 'Hackathons' | 'Research & Internships'
  >('ALL');

  const filteredOpportunities = useMemo(() => {
    return OPPORTUNITIES_LIST.filter((opp) => {
      if (categoryFilter !== 'ALL' && opp.category !== categoryFilter) return false;
      return true;
    }).sort((a, b) => {
      const aMatch = a.stateScope === selectedState ? 0 : 1;
      const bMatch = b.stateScope === selectedState ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [categoryFilter, selectedState]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Scholarships, Hackathons &amp; Research Opportunities
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Prioritized for {selectedState === 'TG' ? 'Telangana (TG)' : 'Andhra Pradesh (AP)'} and national
              student tracks. No scholarship amounts, cutoff ranks, or cycle deadlines are invented—verify active
              schedules directly on official portals.
            </p>
          </div>
          <VerificationRequiredBadge />
        </div>

        <div
          className="mt-5 inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          role="group"
          aria-label="Filter opportunities by category"
        >
          {(
            ['ALL', 'Scholarships', 'Hackathons', 'Research & Internships'] as const
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
                categoryFilter === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filteredOpportunities.map((opp) => (
          <article
            key={opp.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">{opp.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{opp.stateScope === 'NATIONAL' ? 'National' : opp.stateScope}</span>
                </div>
                {opp.isVerifiedOfficialPortal && <VerifiedBadge />}
              </div>

              <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                {opp.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {opp.verifiedFacts}
              </p>

              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/50 p-3">
                <VerificationRequiredBadge />
                <ul className="mt-2 space-y-1 text-xs text-amber-950">
                  {opp.verificationRequiredItems.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-xs text-slate-500">{opp.sponsorOrPortal}</span>
              <SafeExternalLink
                href={opp.portalUrl}
                className="text-xs"
                ariaLabel={`Open ${opp.sponsorOrPortal} portal`}
              >
                Check Official Portal
              </SafeExternalLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
