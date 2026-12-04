import { BookOpen, Play, Users } from 'lucide-react';
import { useState } from 'react';
import { StateCode } from '../types';

interface HeroSectionProps {
  selectedState: StateCode;
  onChangeState: (state: StateCode) => void;
  parentView: boolean;
  onToggleParentView: () => void;
  onRunDemo: () => void;
  onOpenOnboarding: () => void;
  isDemoActive: boolean;
}

export function HeroSection({
  selectedState,
  onChangeState,
  parentView,
  onToggleParentView,
  onRunDemo,
  onOpenOnboarding,
  isDemoActive,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-white"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-12">
        {/* Workspace Control Bar: State Switcher + Parent View Toggle */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-600">State Ruleset</span>
            <div
              role="group"
              aria-label="Select state ruleset"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                onClick={() => onChangeState('TG')}
                aria-pressed={selectedState === 'TG'}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  selectedState === 'TG'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Telangana (TG)
              </button>
              <button
                type="button"
                onClick={() => onChangeState('AP')}
                aria-pressed={selectedState === 'AP'}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  selectedState === 'AP'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Andhra Pradesh (AP)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleParentView}
              aria-pressed={parentView}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                parentView
                  ? 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{parentView ? 'Parent View: Active' : 'Switch to Parent View'}</span>
            </button>
          </div>
        </div>

        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-slate-600">
                Telangana &amp; Andhra Pradesh Academic Guidance · Verified State &amp; National Rules
              </p>

              <h1
                id="hero-heading"
                className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Clarity for MPC, BiPC, Diploma &amp; Degree Pathways in TG and AP
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Compare verified TG EAPCET, AP EAPCET, POLYCET, JEE Main, and NEET-UG eligibility rules,
                explore an 8-stage progression roadmap, and plan with your family without guessed cutoffs or
                invented deadlines.
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Guidance notice: Pathway rankings are interest- and goal-aligned only—not psychometric,
                aptitude-certified, or guaranteed.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onRunDemo}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Run Demo: Class 10 Student (Telangana – MPC vs. BiPC)</span>
              </button>

              <button
                type="button"
                onClick={onOpenOnboarding}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>Build Custom Profile</span>
              </button>
            </div>

            {isDemoActive && (
              <p className="mt-3 text-xs font-medium text-emerald-800">
                Demo profile loaded in memory: Class 10 (Telangana) · Equal Maths, Physics &amp; Biology interests · Marks skipped.
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/hero_academic_planning_1796365234282.jpg"
                  alt="Student planning engineering and biology coursework in a sunlit Hyderabad academic library"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[240px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-white to-blue-50 p-6 text-center">
                  <BookOpen className="h-10 w-10 text-blue-700" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-semibold text-slate-900">
                    PathShaala AI Planning Workspace
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-600">
                    MPC, BiPC, Diploma &amp; Undergraduate guidance grounded in official TGCHE, APSCHE, SBTET, and NTA rules.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Key Context Strip */}
        <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-slate-500">Verified Official Portals</dt>
            <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">10</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Progression Stages</dt>
            <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900">8 Stages</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Active State Context</dt>
            <dd className="mt-1 font-mono text-lg font-semibold text-slate-900">
              {selectedState === 'TG' ? 'Telangana (TG)' : 'Andhra Pradesh (AP)'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Profile Storage Mode</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">Consent-Gated Local</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
