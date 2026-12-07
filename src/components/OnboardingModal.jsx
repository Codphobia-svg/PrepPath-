import React, { useState } from 'react';
import {
  Target,
  Sliders,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ClipboardCheck,
} from 'lucide-react';
import {
  AREA_META,
  TARGET_ROLES,
  DIAGNOSTIC_SURVEY_QUESTIONS,
} from '../data/prepData';

export default function OnboardingModal({ initialProfile, onComplete, onCancel }) {
  const [step, setStep] = useState(1);
  const [targetRole, setTargetRole] = useState(initialProfile?.targetRole || TARGET_ROLES[0]);
  const [college, setCollege] = useState(initialProfile?.college || 'B.Tech CSE — Final Year');
  const [targetTimeline, setTargetTimeline] = useState(initialProfile?.targetTimeline || '3 Months (Campus Drive)');
  const [dailyGoalMins, setDailyGoalMins] = useState(initialProfile?.dailyGoalMins || 90);

  const [selfBaseline, setSelfBaseline] = useState({
    aptitude: 65,
    dsa: 40,
    core: 55,
    communication: 55,
    projects: 70,
    mockInterviews: 25,
  });

  const [answers, setAnswers] = useState({});

  const handleFinish = () => {
    // Combine self-assessment with diagnostic mini-test correctness
    const finalBaseline = { ...selfBaseline };
    DIAGNOSTIC_SURVEY_QUESTIONS.forEach((q) => {
      if (answers[q.id] !== undefined) {
        const isCorrect = answers[q.id] === q.answer;
        const delta = isCorrect ? 10 : -8;
        finalBaseline[q.area] = Math.max(15, Math.min(95, finalBaseline[q.area] + delta));
      }
    });

    onComplete({
      profileUpdates: {
        targetRole,
        college,
        targetTimeline,
        dailyGoalMins: Number(dailyGoalMins),
        onboardingCompleted: true,
      },
      baselineScores: finalBaseline,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-login-modal p-6 sm:p-8 my-auto">
        {/* Top Progress Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C2AE8] bg-[#F3EBFF] px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              Step {step} of 3 • Personalize Your PrepPath
            </span>
            <h2 className="font-display text-2xl text-[#111827] mt-2">
              {step === 1 && 'Set Your Placement Goal'}
              {step === 2 && 'Rate Your Current Level'}
              {step === 3 && 'Quick Diagnostic Check'}
            </h2>
          </div>
          {onCancel && (
            <button
              onClick={onCancel}
              className="text-xs font-semibold text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              Skip for now
            </button>
          )}
        </div>

        {/* Step Indicator Bar */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-colors ${
                s <= step ? 'bg-[#7C2AE8]' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Role & Survey */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Target Placement Role
              </label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#7C2AE8]"
              >
                {TARGET_ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Degree / Branch
                </label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#7C2AE8]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Target Timeline
                </label>
                <select
                  value={targetTimeline}
                  onChange={(e) => setTargetTimeline(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#7C2AE8]"
                >
                  <option>1 Month (Urgent Drive)</option>
                  <option>3 Months (Campus Drive)</option>
                  <option>6 Months (Structured Prep)</option>
                  <option>1 Year (Long-Term Track)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                <span>Daily Study Commitment</span>
                <span className="text-[#7C2AE8]">{dailyGoalMins} mins / day</span>
              </div>
              <input
                type="range"
                min="30"
                max="240"
                step="15"
                value={dailyGoalMins}
                onChange={(e) => setDailyGoalMins(Number(e.target.value))}
                className="w-full accent-[#7C2AE8]"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>30 mins (Light)</span>
                <span>90 mins (Recommended)</span>
                <span>4 hrs (Intensive)</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: 6-Area Self-Assessment */}
        {step === 2 && (
          <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
            <p className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-[#7C2AE8]" />
              Be honest about where you stand today — this sets your starting baseline for tracking improvement.
            </p>
            {AREA_META.map((area) => (
              <div key={area.id} className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <span className="text-sm font-bold text-[#111827]">{area.name}</span>
                    <p className="text-[11px] text-gray-500">{area.subtitle}</p>
                  </div>
                  <span
                    className="text-sm font-extrabold px-2.5 py-0.5 rounded-lg"
                    style={{ backgroundColor: area.bgLight, color: area.color }}
                  >
                    {selfBaseline[area.id]}%
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="95"
                  step="5"
                  value={selfBaseline[area.id]}
                  onChange={(e) =>
                    setSelfBaseline((prev) => ({
                      ...prev,
                      [area.id]: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-[#7C2AE8]"
                />
              </div>
            ))}
          </div>
        )}

        {/* Step 3: Diagnostic Mock Check */}
        {step === 3 && (
          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
            <p className="text-xs text-gray-500 flex items-center gap-1.5">
              <ClipboardCheck className="w-4 h-4 text-[#7C2AE8]" />
              Answer these 4 quick baseline questions to calibrate your starting readiness score:
            </p>
            {DIAGNOSTIC_SURVEY_QUESTIONS.map((q, idx) => (
              <div key={q.id} className="rounded-xl border border-gray-200 p-4 space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold text-[#111827]">
                  {idx + 1}. {q.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`text-left text-xs px-3 py-2.5 rounded-lg border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#7C2AE8] bg-[#F3EBFF] text-[#7C2AE8] font-semibold'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-7 pt-4 border-t border-gray-100 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Target className="w-3.5 h-3.5 text-[#7C2AE8]" />
              Takes under 60 seconds
            </div>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="px-6 py-2.5 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Generate My PrepPath Dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
