import { Check, CheckCircle2, Circle, Copy } from 'lucide-react';
import { useState } from 'react';
import {
  PORTFOLIO_CHECKLIST_ITEMS,
  PROJECT_IDEAS,
  README_TEMPLATE,
} from '../data/pathwaysAndContent';

interface ShowcaseViewProps {
  completedPortfolioItems: Record<string, boolean>;
  onTogglePortfolioItem: (id: string) => void;
}

export function ShowcaseView({
  completedPortfolioItems,
  onTogglePortfolioItem,
}: ShowcaseViewProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const completedCount = PORTFOLIO_CHECKLIST_ITEMS.filter(
    (item) => completedPortfolioItems[item.id]
  ).length;

  const handleCopyReadme = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable in this browser context.');
      }
      await navigator.clipboard.writeText(README_TEMPLATE);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Project Ideas & Build Guides */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Build &amp; Showcase — Domain Project Ideas &amp; Guides
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Practical starter projects spanning Computer Science/AI, Biomedical Engineering, and Allied Health
          documentation.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PROJECT_IDEAS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-5"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700">{project.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.stream}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {project.problemStatement}
                </p>

                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-slate-900">Build Guide</h4>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700">
                    {project.buildSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <h4 className="text-xs font-semibold text-slate-900">Expected Deliverables</h4>
                <p className="mt-1 text-xs text-slate-600">{project.deliverables.join(' · ')}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* README Template & Portfolio Checklist */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Copyable Student README Template
              </h3>
              <p className="text-xs text-slate-600">
                Includes problem statement, non-claims scope, and reproducibility notes.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyReadme}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied README</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy README Template</span>
                </>
              )}
            </button>
          </div>

          {copyStatus === 'error' && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-700">
              Clipboard access is blocked in this environment. Select and copy the text block below manually.
            </p>
          )}

          <pre className="mt-4 max-h-[320px] overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{README_TEMPLATE}</code>
          </pre>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Portfolio Quality Checklist
            </h3>
            <span className="font-mono text-xs font-semibold tabular-nums text-blue-700">
              {completedCount} / {PORTFOLIO_CHECKLIST_ITEMS.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Verify each standard before sharing your project in college or internship applications.
          </p>

          <ul className="mt-4 space-y-2.5">
            {PORTFOLIO_CHECKLIST_ITEMS.map((item) => {
              const checked = Boolean(completedPortfolioItems[item.id]);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onTogglePortfolioItem(item.id)}
                    className={`flex w-full items-start gap-2.5 rounded-lg border p-3 text-left text-xs transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/50 text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
