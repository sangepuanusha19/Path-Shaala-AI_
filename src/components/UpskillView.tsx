import { CheckSquare, Square } from 'lucide-react';
import { LEARNING_RESOURCES, SEVEN_DAY_MPC_BIPC_PLAN } from '../data/pathwaysAndContent';
import { StudentProfile } from '../types';
import { SafeExternalLink, VerifiedBadge } from './Badges';

interface UpskillViewProps {
  profile: StudentProfile | null;
  completedDays: Record<number, boolean>;
  onToggleDay: (day: number) => void;
}

export function UpskillView({ profile, completedDays, onToggleDay }: UpskillViewProps) {
  const completedDayCount = SEVEN_DAY_MPC_BIPC_PLAN.filter((d) => completedDays[d.day]).length;

  const derivedSkillGaps = (() => {
    if (!profile) {
      return [
        {
          area: 'Subject Comfort Baseline',
          detail: 'Complete onboarding or run the Class 10 demo to map your Maths, Physics, Biology, and Computing gaps.',
        },
        {
          area: 'Exam Rule Literacy',
          detail: 'Review 10+2 subject requirements across TG/AP EAPCET, JEE Main, and NEET-UG before finalizing stream choices.',
        },
      ];
    }

    const gaps: { area: string; detail: string }[] = [];
    if (profile.marks.skipped) {
      gaps.push({
        area: 'Diagnostic Subject Assessment Needed',
        detail: 'Because marks were skipped, complete 1 NCERT/Khan Academy diagnostic quiz each in Maths and Biology this week.',
      });
    }
    if (profile.interests.computing <= 3) {
      gaps.push({
        area: 'Foundational Programming & Logic',
        detail: 'Practice step-by-step problem decomposition and basic Python variables/loops via SWAYAM/NPTEL introductory modules.',
      });
    } else {
      gaps.push({
        area: 'Applied Quantitative & Algorithmic Thinking',
        detail: 'Connect Class 10–12 algebra and coordinate geometry directly to Python plotting and basic data structures.',
      });
    }
    if (profile.interests.biology >= 4) {
      gaps.push({
        area: 'Molecular & Systems Biology Bridge',
        detail: 'Pair NCERT Cell Biology concepts with structured mechanism summaries and biomedical instrumentation reading.',
      });
    }
    return gaps;
  })();

  return (
    <div className="space-y-6">
      {/* Skill Gaps & Free Verified Resources */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Identified Skill Gaps
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Actionable areas derived from your current profile and skipped diagnostic fields.
          </p>
          <ul className="mt-4 space-y-3">
            {derivedSkillGaps.map((gap) => (
              <li key={gap.area} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-bold text-slate-900">{gap.area}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{gap.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Free Official &amp; Open Learning Resources
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Zero paid upsells. Official TG/AP Intermediate board links carry verified badges.
          </p>
          <div className="mt-4 divide-y divide-slate-100">
            {LEARNING_RESOURCES.map((res) => (
              <div key={res.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-800">{res.provider}</span>
                    <span aria-hidden="true">·</span>
                    <span>{res.focusArea}</span>
                  </div>
                  {res.isVerifiedOfficialPortal && <VerifiedBadge />}
                </div>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <SafeExternalLink href={res.url} className="text-sm font-semibold">
                    {res.title}
                  </SafeExternalLink>
                </div>
                <p className="mt-1 text-xs text-slate-600">{res.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Seven-Day Exploration Plan */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              7-Day MPC vs. BiPC Exploration Plan
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Short daily practical tasks to compare Mathematics/Computing against Biology/Medicine before committing to a 10+2 stream.
            </p>
          </div>
          <div className="font-mono text-sm font-semibold tabular-nums text-slate-900">
            {completedDayCount} / 7 days completed
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {SEVEN_DAY_MPC_BIPC_PLAN.map((item) => {
            const done = Boolean(completedDays[item.day]);
            return (
              <div
                key={item.day}
                className={`rounded-xl border p-4 transition-colors ${
                  done ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    aria-label={`Mark Day ${item.day}: ${item.title} as complete`}
                    onClick={() => onToggleDay(item.day)}
                    className="mt-0.5 shrink-0 text-slate-500 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    {done ? (
                      <CheckSquare className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Square className="h-5 w-5 text-slate-400" aria-hidden="true" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-blue-700 tabular-nums">
                        Day 0{item.day}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Focus: {item.streamFocus}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      <span className="font-semibold">Task: </span>
                      {item.practicalTask}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">Reflect: </span>
                      {item.reflectionPrompt}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
