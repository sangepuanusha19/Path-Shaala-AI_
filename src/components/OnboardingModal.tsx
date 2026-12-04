import { ArrowLeft, ArrowRight, Check, SkipForward, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EMPTY_PROFILE_DRAFT } from '../data/pathwaysAndContent';
import { ConsentState, EducationLevel, StateCode, StudentProfile } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  initialProfile: StudentProfile | null;
  initialConsent: ConsentState;
  defaultState: StateCode;
  onClose: () => void;
  onSaveProfile: (profile: StudentProfile, consent: ConsentState) => void;
  onDeleteAllData: () => void;
}

const EDUCATION_OPTIONS: { value: EducationLevel; label: string; hint: string }[] = [
  { value: 'class10', label: 'Class 10 (SSC / CBSE / ICSE)', hint: 'Deciding between Intermediate MPC, BiPC, or POLYCET Diploma' },
  { value: 'inter_mpc', label: 'Intermediate 10+2 (MPC)', hint: 'Targeting TG/AP EAPCET Engineering or JEE Main' },
  { value: 'inter_bipc', label: 'Intermediate 10+2 (BiPC)', hint: 'Targeting NEET-UG, Pharmacy, Agriculture, or Allied Health' },
  { value: 'diploma', label: 'Polytechnic Diploma (SBTET)', hint: '3-Year Diploma targeting TG/AP ECET lateral entry to B.Tech' },
  { value: 'ug', label: 'Undergraduate Student', hint: 'Building skills, projects, scholarships, and internships' },
];

const GOAL_OPTIONS = [
  'Explore MPC vs. BiPC before Intermediate admission',
  'Software, Computing & AI Engineering',
  'Biomedical / Biotechnology Interdisciplinary Path',
  'Medicine, Pharmacy & Allied Health Sciences',
  'Polytechnic Diploma & Lateral Entry Engineering',
  'Identify Verified State Scholarship Eligibility',
];

const CATEGORY_OPTIONS = ['General', 'SC', 'ST', 'BC', 'EBC', 'Minority', 'Disabled'];
const BUDGET_OPTIONS = [
  'Prefer Government / Fee Reimbursement Supported',
  'Moderate Tuition Planning',
  'Flexible / Open to University & Private Colleges',
];
const COLLEGE_PREFS = [
  'Government / State University Colleges',
  'Private Autonomous Colleges',
  'Open to Both Government & Private',
];

export function OnboardingModal({
  isOpen,
  initialProfile,
  initialConsent,
  defaultState,
  onClose,
  onSaveProfile,
  onDeleteAllData,
}: OnboardingModalProps) {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<StudentProfile>(
    initialProfile ?? { ...EMPTY_PROFILE_DRAFT, state: defaultState }
  );
  const [consent, setConsent] = useState<ConsentState>(initialConsent);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setDraft(initialProfile ?? { ...EMPTY_PROFILE_DRAFT, state: defaultState });
      setConsent(initialConsent);
      setValidationError(null);
      setDeleteConfirmed(false);
    }
  }, [isOpen, initialProfile, initialConsent, defaultState]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleGoal = (goal: string) => {
    setDraft((prev) => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter((g) => g !== goal)
        : [...prev.goals, goal],
    }));
  };

  const handleSkipOptional = () => {
    setValidationError(null);
    setDraft((prev) => ({
      ...prev,
      marks: {
        overallPercent: '',
        mathMarks: '',
        physicsMarks: '',
        biologyMarks: '',
        skipped: true,
      },
      budget: null,
      category: null,
      collegePreference: null,
      isDemo: false,
    }));
    if (step === 2) setStep(3);
    else if (step === 4) setStep(5);
  };

  const validateNumericField = (value: string): boolean => {
    if (!value.trim()) return true;
    const num = Number(value);
    return !Number.isNaN(num) && num >= 0 && num <= 100;
  };

  const handleNext = () => {
    if (step === 2 && !draft.marks.skipped) {
      const allValid =
        validateNumericField(draft.marks.overallPercent) &&
        validateNumericField(draft.marks.mathMarks) &&
        validateNumericField(draft.marks.physicsMarks) &&
        validateNumericField(draft.marks.biologyMarks);

      if (!allValid) {
        setValidationError('Please enter valid percentage scores between 0 and 100, or click "Skip Optional Fields".');
        return;
      }
    }
    setValidationError(null);
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleSubmit = () => {
    setValidationError(null);
    const hasAnyMarks =
      draft.marks.overallPercent.trim() !== '' ||
      draft.marks.mathMarks.trim() !== '' ||
      draft.marks.physicsMarks.trim() !== '' ||
      draft.marks.biologyMarks.trim() !== '';

    const finalProfile: StudentProfile = {
      ...draft,
      isDemo: false,
      marks: {
        ...draft.marks,
        skipped: draft.marks.skipped || !hasAnyMarks,
      },
    };
    onSaveProfile(finalProfile, consent);
    onClose();
  };

  const handleDeleteClick = () => {
    onDeleteAllData();
    setDeleteConfirmed(true);
    setDraft({ ...EMPTY_PROFILE_DRAFT, state: defaultState });
    setConsent({ storageConsent: false, agentConsent: false });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="onboarding-title" className="font-display text-lg font-bold text-slate-900">
              Student Profile &amp; Preferences
            </h2>
            <p className="text-xs text-slate-500">
              Step {step} of 5 · No physical street address required
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close onboarding modal"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 min-h-[40px] min-w-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="grid grid-cols-5 gap-1 bg-slate-100 px-6 py-2" aria-label="Onboarding progress">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-colors ${
                s <= step ? 'bg-blue-700' : 'bg-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {validationError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
            >
              {validationError}
            </div>
          )}

          {deleteConfirmed && (
            <div
              role="status"
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
            >
              All profile, roadmap, and Career Agent data has been deleted from browser storage.
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-900">
                  1. Select State Ruleset
                </label>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(['TG', 'AP'] as StateCode[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, state: st }))}
                      className={`rounded-lg border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        draft.state === st
                          ? 'border-blue-700 bg-blue-50 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-sm font-semibold">
                        {st === 'TG' ? 'Telangana (TG)' : 'Andhra Pradesh (AP)'}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600">
                        {st === 'TG'
                          ? 'TG EAPCET, TG POLYCET, TGBIE & ePASS'
                          : 'AP EAPCET, AP POLYCET, BIEAP & Jnanabhumi'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900">
                  2. Current Education Level
                </label>
                <div className="mt-2 space-y-2">
                  {EDUCATION_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, educationLevel: opt.value }))}
                      className={`w-full rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        draft.educationLevel === opt.value
                          ? 'border-blue-700 bg-blue-50 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-sm font-semibold">{opt.label}</div>
                      <div className="text-xs text-slate-600">{opt.hint}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Academic Marks (Optional)
                  </h3>
                  <p className="text-xs text-slate-600">
                    If skipped, PathShaala AI will state which 10+2 or board checks remain unverified rather than guessing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSkipOptional}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 min-h-[38px]"
                >
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Skip Optional Fields</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="overallPercent" className="block text-xs font-medium text-slate-700">
                    Overall Aggregate (%)
                  </label>
                  <input
                    id="overallPercent"
                    type="number"
                    min={0}
                    max={100}
                    placeholder="Optional (e.g. 86)"
                    value={draft.marks.overallPercent}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        marks: { ...prev.marks, overallPercent: e.target.value, skipped: false },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="mathMarks" className="block text-xs font-medium text-slate-700">
                    Mathematics (%)
                  </label>
                  <input
                    id="mathMarks"
                    type="number"
                    min={0}
                    max={100}
                    placeholder="Optional"
                    value={draft.marks.mathMarks}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        marks: { ...prev.marks, mathMarks: e.target.value, skipped: false },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="physicsMarks" className="block text-xs font-medium text-slate-700">
                    Physics / Physical Science (%)
                  </label>
                  <input
                    id="physicsMarks"
                    type="number"
                    min={0}
                    max={100}
                    placeholder="Optional"
                    value={draft.marks.physicsMarks}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        marks: { ...prev.marks, physicsMarks: e.target.value, skipped: false },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="biologyMarks" className="block text-xs font-medium text-slate-700">
                    Biology / Biological Science (%)
                  </label>
                  <input
                    id="biologyMarks"
                    type="number"
                    min={0}
                    max={100}
                    placeholder="Optional"
                    value={draft.marks.biologyMarks}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        marks: { ...prev.marks, biologyMarks: e.target.value, skipped: false },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Subject Interests (1 = Low, 5 = High)
                </h3>
                <p className="text-xs text-slate-600">
                  Recommendations are interest- and goal-aligned only, not psychometric or aptitude-certified.
                </p>
                <div className="mt-3 space-y-3">
                  {(
                    [
                      { key: 'math', label: 'Mathematics' },
                      { key: 'physics', label: 'Physics' },
                      { key: 'biology', label: 'Biology' },
                      { key: 'computing', label: 'Computing & Problem Solving' },
                    ] as const
                  ).map(({ key, label }) => (
                    <div
                      key={key}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 px-3.5 py-2.5"
                    >
                      <span className="text-sm font-medium text-slate-800">{label}</span>
                      <div className="flex items-center gap-1.5" role="group" aria-label={`${label} interest level`}>
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                interests: { ...prev.interests, [key]: val },
                              }))
                            }
                            aria-pressed={draft.interests[key] === val}
                            className={`h-8 w-8 rounded-md font-mono text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                              draft.interests[key] === val
                                ? 'bg-blue-700 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {val}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">Career &amp; Study Goals</h3>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {GOAL_OPTIONS.map((goal) => {
                    const selected = draft.goals.includes(goal);
                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => toggleGoal(goal)}
                        aria-pressed={selected}
                        className={`flex items-start gap-2 rounded-lg border p-3 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          selected
                            ? 'border-blue-700 bg-blue-50 font-semibold text-slate-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            selected ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                        <span>{goal}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Budget, Category &amp; College Preference (Optional)
                  </h3>
                  <p className="text-xs text-slate-600">
                    Used solely to note relevant scholarship portals (Telangana ePASS / AP Jnanabhumi).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSkipOptional}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 min-h-[38px]"
                >
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Skip Optional Fields</span>
                </button>
              </div>

              <div>
                <label htmlFor="categorySelect" className="block text-xs font-semibold text-slate-800">
                  Category (Optional — for state scholarship portal context)
                </label>
                <select
                  id="categorySelect"
                  value={draft.category ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      category: e.target.value ? e.target.value : null,
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="">Skip / Prefer not to say</option>
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="budgetSelect" className="block text-xs font-semibold text-slate-800">
                  Annual Budget Preference (Optional)
                </label>
                <select
                  id="budgetSelect"
                  value={draft.budget ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      budget: e.target.value ? e.target.value : null,
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="">Skip / Undecided</option>
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="collegePrefSelect" className="block text-xs font-semibold text-slate-800">
                  College Preference (Optional)
                </label>
                <select
                  id="collegePrefSelect"
                  value={draft.collegePreference ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      collegePreference: e.target.value ? e.target.value : null,
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="">Skip / No preference yet</option>
                  {COLLEGE_PREFS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Privacy &amp; Explicit Consent Controls
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  By default, nothing is written to localStorage. Choose below whether to persist your profile and
                  progress in this browser. Career Agent consent is kept separate.
                </p>
              </div>

              <label className="flex items-start gap-3 rounded-lg border border-slate-200 p-4 cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={consent.storageConsent}
                  onChange={(e) =>
                    setConsent((prev) => ({ ...prev, storageConsent: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />
                <span className="text-xs leading-relaxed text-slate-800">
                  <strong className="block text-sm text-slate-900">
                    Save profile &amp; roadmap progress locally (Consent Required)
                  </strong>
                  When unchecked, your profile works in memory for this session only and is never saved to
                  localStorage.
                </span>
              </label>

              <label className="flex items-start gap-3 rounded-lg border border-slate-200 p-4 cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={consent.agentConsent}
                  onChange={(e) =>
                    setConsent((prev) => ({ ...prev, agentConsent: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />
                <span className="text-xs leading-relaxed text-slate-800">
                  <strong className="block text-sm text-slate-900">
                    Enable Consent-Gated Weekly Career Agent (Separate Consent)
                  </strong>
                  Allows unlocking weekly checklists and saving your active Career Agent track locally.
                </span>
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50/50 p-4">
                <div>
                  <p className="text-xs font-semibold text-red-900">Data Removal Control</p>
                  <p className="text-xs text-red-700">
                    Immediately clear all saved profile, roadmap, and Career Agent data from this browser.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDeleteClick}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete My Profile Data</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((prev) => Math.max(1, prev - 1))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 min-h-[40px]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleSkipOptional}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 min-h-[40px]"
            >
              <span>Skip Optional Fields</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800 min-h-[40px]"
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800 min-h-[40px]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Apply Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
