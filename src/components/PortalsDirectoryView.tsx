import { useMemo, useState } from 'react';
import { VERIFIED_RULES } from '../data/verifiedRules';
import { StateCode } from '../types';
import { SafeExternalLink, VerificationRequiredBadge, VerifiedBadge } from './Badges';

interface PortalsDirectoryViewProps {
  selectedState: StateCode;
}

export function PortalsDirectoryView({ selectedState }: PortalsDirectoryViewProps) {
  const [regionFilter, setRegionFilter] = useState<'ALL' | StateCode | 'NATIONAL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPortals = useMemo(() => {
    return VERIFIED_RULES.filter((portal) => {
      if (regionFilter !== 'ALL' && portal.state !== regionFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          portal.name.toLowerCase().includes(q) ||
          portal.conductingBody.toLowerCase().includes(q) ||
          portal.verifiedSummary.toLowerCase().includes(q) ||
          portal.portalLabel.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => {
      const aMatch = a.state === selectedState ? 0 : 1;
      const bMatch = b.state === selectedState ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [regionFilter, searchQuery, selectedState]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Telangana, Andhra Pradesh &amp; National Official Portal Directory
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Verified government and testing agency portals for admissions, intermediate boards, polytechnic
              diplomas, and fee reimbursement. Always verify active deadlines directly on these official sites.
            </p>
          </div>
          <VerifiedBadge />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1" role="group" aria-label="Filter portals by jurisdiction">
            {(
              [
                { id: 'ALL', label: 'All Portals' },
                { id: 'TG', label: 'Telangana (TG)' },
                { id: 'AP', label: 'Andhra Pradesh (AP)' },
                { id: 'NATIONAL', label: 'National' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRegionFilter(opt.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
                  regionFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-64">
            <label htmlFor="portal-search" className="sr-only">
              Search official portals
            </label>
            <input
              id="portal-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by exam, board, or portal..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3">Portal / Exam</th>
                <th className="px-4 py-3">Jurisdiction</th>
                <th className="px-4 py-3">Authority &amp; Verified Scope</th>
                <th className="px-4 py-3">Official Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPortals.map((portal) => (
                <tr key={portal.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-4 align-top">
                    <div className="font-display font-bold text-slate-900">{portal.name}</div>
                    <div className="mt-1 text-xs text-slate-500">{portal.category}</div>
                  </td>
                  <td className="px-4 py-4 align-top font-mono text-xs font-semibold text-slate-700">
                    {portal.state}
                  </td>
                  <td className="px-4 py-4 align-top">
                    <div className="text-xs font-semibold text-slate-800">{portal.conductingBody}</div>
                    <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-600">
                      {portal.verifiedSummary}
                    </p>
                    <div className="mt-2">
                      <VerificationRequiredBadge />
                    </div>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <div className="space-y-1.5">
                      <VerifiedBadge />
                      <div>
                        <SafeExternalLink
                          href={portal.portalUrl}
                          className="text-xs"
                          ariaLabel={`Visit ${portal.name} official portal at ${portal.portalLabel}`}
                        >
                          {portal.portalLabel}
                        </SafeExternalLink>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPortals.length === 0 && (
          <div className="p-8 text-center text-sm text-slate-600">
            No official portals match your search filter.
          </div>
        )}
      </div>
    </div>
  );
}
