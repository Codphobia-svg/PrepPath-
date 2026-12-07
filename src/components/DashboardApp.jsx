import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Map,
  ClipboardCheck,
  BarChart3,
  CalendarClock,
  Flame,
  LogOut,
  Home,
  Plus,
  CheckCircle2,
  Circle,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Copy,
  Check,
  SlidersHorizontal,
  ExternalLink,
  Calculator,
  Code2,
  Cpu,
  MessageSquare,
  FolderGit2,
  Mic,
  Trash2,
  Menu,
  X,
  Award,
} from 'lucide-react';
import {
  AREA_META,
  PRACTICE_QUIZZES,
  MOCK_INTERVIEW_PROMPTS,
  TARGET_ROLES,
  computeOverallReadiness,
  getReadinessStatus,
  getSkillGaps,
} from '../data/prepData';
import {
  ReadinessGauge,
  RadarComparisonChart,
  AreaComparisonBars,
  WeeklyActivityChart,
} from './Charts';

const ICON_MAP = {
  Calculator,
  Code2,
  Cpu,
  MessageSquare,
  FolderGit2,
  Mic,
};

export default function DashboardApp({
  appState,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  onAddProject,
  onToggleProjectStar,
  onAddMockLog,
  onRecordQuiz,
  onLogStudyMinutes,
  onUpdateProfile,
  onRetakeOnboarding,
  onResetDemo,
  onBackToLanding,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedArea, setSelectedArea] = useState('dsa');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Add Task state
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDiff, setNewTaskDiff] = useState('Medium');
  const [newTaskMins, setNewTaskMins] = useState(45);

  // Add Project state
  const [projName, setProjName] = useState('');
  const [projStack, setProjStack] = useState('');
  const [projStatus, setProjStatus] = useState('In Progress');
  const [projNotes, setProjNotes] = useState('');

  // Add Mock Log state
  const [mockType, setMockType] = useState('Technical (DSA + Core)');
  const [mockInterviewer, setMockInterviewer] = useState('');
  const [mockScore, setMockScore] = useState(65);
  const [mockNotes, setMockNotes] = useState('');

  // Quiz Player state
  const [quizArea, setQuizArea] = useState('aptitude');
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizElapsed, setQuizElapsed] = useState(0);

  // Mock Simulator state
  const [simIndex, setSimIndex] = useState(0);
  const [showSimTips, setShowSimTips] = useState(false);
  const [simSelfScore, setSimSelfScore] = useState(70);

  // Focus Timer state
  const [timerDuration, setTimerDuration] = useState(25 * 60);
  const [timerLeft, setTimerLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Copy Report state
  const [copiedReport, setCopiedReport] = useState(false);

  // Settings form state
  const [editRole, setEditRole] = useState(appState.profile.targetRole);
  const [editGoal, setEditGoal] = useState(appState.profile.dailyGoalMins);

  useEffect(() => {
    setEditRole(appState.profile.targetRole);
    setEditGoal(appState.profile.dailyGoalMins);
  }, [appState.profile.targetRole, appState.profile.dailyGoalMins]);

  useEffect(() => {
    if (!quizStarted || quizSubmitted) return;
    const t = setInterval(() => setQuizElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [quizStarted, quizSubmitted]);

  useEffect(() => {
    if (!timerRunning) return;
    const t = setInterval(() => {
      setTimerLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [timerRunning]);

  const { profile, baselineScores, currentScores, tasks, projects, mockLogs, quizHistory, weeklyActivity } =
    appState;

  const overallReadiness = computeOverallReadiness(currentScores);
  const baselineReadiness = computeOverallReadiness(baselineScores);
  const readinessDelta = overallReadiness - baselineReadiness;
  const readinessStatus = getReadinessStatus(overallReadiness);
  const skillGaps = getSkillGaps(currentScores, baselineScores);
  const weakAreas = skillGaps.slice(0, 2);

  // Prioritize next tasks from weakest areas first
  const priorityMap = {};
  skillGaps.forEach((g, idx) => {
    priorityMap[g.id] = idx;
  });
  const recommendedTasks = tasks
    .filter((t) => !t.completed)
    .sort((a, b) => (priorityMap[a.area] ?? 9) - (priorityMap[b.area] ?? 9))
    .slice(0, 5);

  const totalWeeklyMins = weeklyActivity.reduce((sum, d) => sum + d.mins, 0);
  const totalCompletedTasks = tasks.filter((t) => t.completed).length;

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'roadmap', label: '6-Area Roadmap', icon: Map },
    { id: 'assessments', label: 'Practice & Mocks', icon: ClipboardCheck },
    { id: 'analytics', label: 'Progress & Gaps', icon: BarChart3 },
    { id: 'planner', label: 'Consistency & Timer', icon: CalendarClock },
  ];

  const openAreaRoadmap = (areaId) => {
    setSelectedArea(areaId);
    setActiveTab('roadmap');
  };

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask({
      area: selectedArea,
      title: newTaskTitle.trim(),
      level: 'Custom',
      difficulty: newTaskDiff,
      estMins: Number(newTaskMins) || 30,
    });
    setNewTaskTitle('');
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!projName.trim()) return;
    onAddProject({
      name: projName.trim(),
      stack: projStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      status: projStatus,
      architectureNotes: projNotes.trim() || 'Documented architecture and measurable outcomes.',
    });
    setProjName('');
    setProjStack('');
    setProjNotes('');
  };

  const handleCreateMockLog = (e) => {
    e.preventDefault();
    onAddMockLog({
      type: mockType,
      interviewer: mockInterviewer.trim() || 'Self / Peer Practice',
      score: Number(mockScore),
      notes: mockNotes.trim() || 'Reviewed strengths and identified improvement topics.',
    });
    setMockInterviewer('');
    setMockNotes('');
  };

  const currentQuizQuestions = PRACTICE_QUIZZES[quizArea] || [];

  const handleStartQuiz = (area) => {
    setQuizArea(area);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizElapsed(0);
    setQuizStarted(true);
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    currentQuizQuestions.forEach((q) => {
      if (quizAnswers[q.id] === q.answer) correct += 1;
    });
    const pct = Math.round((correct / currentQuizQuestions.length) * 100);
    setQuizSubmitted(true);
    onRecordQuiz({
      area: quizArea,
      score: pct,
      total: currentQuizQuestions.length,
      correct,
    });
  };

  const formatSecs = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleCopyReport = () => {
    const lines = [
      `PrepPath Placement Readiness Report — ${profile.name}`,
      `Target Role: ${profile.targetRole}`,
      `Overall Readiness: ${overallReadiness}% (${readinessStatus.label}, ${readinessDelta >= 0 ? '+' : ''}${readinessDelta}% vs baseline)`,
      `Study Streak: ${profile.streakDays} days | Tasks Completed: ${totalCompletedTasks}/${tasks.length}`,
      '',
      'Area Breakdown (Baseline -> Current):',
      ...AREA_META.map(
        (a) => `- ${a.name}: ${baselineScores[a.id]}% -> ${currentScores[a.id]}% (${currentScores[a.id] - baselineScores[a.id] >= 0 ? '+' : ''}${currentScores[a.id] - baselineScores[a.id]}%)`
      ),
      '',
      `Top Priority Gaps: ${weakAreas.map((w) => `${w.name} (${w.current}%)`).join(', ')}`,
    ];
    navigator.clipboard?.writeText(lines.join('\n'));
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  const selectedAreaMeta = AREA_META.find((a) => a.id === selectedArea) || AREA_META[0];
  const areaTasks = tasks.filter((t) => t.area === selectedArea);

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#111827] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-gray-200/80 z-30">
        <div className="p-6 border-b border-gray-100">
          <button
            onClick={onBackToLanding}
            className="text-left group cursor-pointer"
            title="Return to Landing Page"
          >
            <span className="font-display text-2xl text-[#7C2AE8] block">PrepPath</span>
            <span className="text-[11px] font-medium text-gray-500">
              Placement Preparation Tracker
            </span>
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#7C2AE8] text-white shadow-sm shadow-[#7C2AE8]/20'
                    : 'text-gray-600 hover:bg-[#F3EBFF]/60 hover:text-[#7C2AE8]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-gray-100">
            <p className="px-4 text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
              6 Prep Areas
            </p>
            {AREA_META.map((area) => {
              const Icon = ICON_MAP[area.iconName] || Code2;
              const score = currentScores[area.id] ?? 0;
              return (
                <button
                  key={area.id}
                  onClick={() => openAreaRoadmap(area.id)}
                  className={`w-full flex items-center justify-between px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeTab === 'roadmap' && selectedArea === area.id
                      ? 'bg-[#F3EBFF] text-[#7C2AE8] font-semibold'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" style={{ color: area.color }} />
                    {area.shortName}
                  </span>
                  <span className="font-bold text-gray-700">{score}%</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-2">
          <button
            onClick={() => setShowSettings(true)}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-gray-50 hover:bg-[#F3EBFF] text-xs font-semibold text-gray-700 hover:text-[#7C2AE8] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Goals & Diagnostic
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToLanding}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              Landing
            </button>
            <button
              onClick={onLogout}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:text-red-600 hover:border-red-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-gray-200 text-gray-700 cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-lg sm:text-xl text-[#111827] truncate">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-[11px] text-gray-500 truncate hidden sm:block">
                Target: <span className="font-semibold text-[#7C2AE8]">{profile.targetRole}</span> •{' '}
                {profile.targetTimeline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              onClick={() => setActiveTab('planner')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold cursor-pointer hover:bg-amber-100 transition-colors"
              title="Consistency Streak"
            >
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>{profile.streakDays}d Streak</span>
            </button>

            <button
              onClick={() => setShowSettings(true)}
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full bg-[#F3EBFF] text-[#7C2AE8] text-xs font-bold cursor-pointer hover:bg-[#EAE0FF] transition-colors"
            >
              <span className="w-6 h-6 rounded-full bg-[#7C2AE8] text-white flex items-center justify-center text-[11px]">
                {profile.name.charAt(0).toUpperCase()}
              </span>
              <span className="hidden sm:inline">{profile.name.split(' ')[0]}</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/40" onClick={() => setMobileNavOpen(false)} />
            <div className="relative w-72 max-w-[80vw] bg-white h-full p-5 flex flex-col z-10 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <span className="font-display text-2xl text-[#7C2AE8]">PrepPath</span>
                <button onClick={() => setMobileNavOpen(false)} className="p-1.5 rounded-lg bg-gray-100">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="flex-1 py-4 space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileNavOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
                        activeTab === item.id
                          ? 'bg-[#7C2AE8] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
              <div className="pt-4 border-t border-gray-100 space-y-2">
                <button
                  onClick={() => {
                    setMobileNavOpen(false);
                    setShowSettings(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#F3EBFF] text-[#7C2AE8] text-xs font-bold"
                >
                  Goals & Retake Diagnostic
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={onBackToLanding}
                    className="flex-1 py-2 rounded-xl border border-gray-200 text-xs font-semibold"
                  >
                    Landing
                  </button>
                  <button
                    onClick={onLogout}
                    className="flex-1 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-red-600"
                  >
                    Log Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Workspace Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6 pb-24 lg:pb-10">
          {/* ================= OVERVIEW TAB ================= */}
          {activeTab === 'overview' && (
            <>
              {/* Top KPI Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                {/* Readiness Gauge Card */}
                <div className="md:col-span-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5">
                  <ReadinessGauge score={overallReadiness} />
                  <div className="text-center sm:text-left space-y-2">
                    <span
                      className="inline-block text-xs font-bold px-3 py-1 rounded-full"
                      style={{ backgroundColor: readinessStatus.bg, color: readinessStatus.color }}
                    >
                      {readinessStatus.label}
                    </span>
                    <h2 className="font-display text-xl text-[#111827]">
                      Am I Placement-Ready?
                    </h2>
                    <p className="text-xs text-gray-600 leading-relaxed">{readinessStatus.note}</p>
                    <div className="pt-1 flex items-center justify-center sm:justify-start gap-2 text-xs font-semibold">
                      <span className="text-emerald-600 inline-flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {readinessDelta >= 0 ? `+${readinessDelta}%` : `${readinessDelta}%`} from baseline
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-gray-500">
                        {totalCompletedTasks}/{tasks.length} tasks
                      </span>
                    </div>
                  </div>
                </div>

                {/* Weakness & Skill-Gap Spotlight */}
                <div className="md:col-span-7 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs font-bold text-[#7C2AE8] uppercase tracking-wider">
                        Skill-Gap Detector
                      </p>
                      <h2 className="font-display text-lg sm:text-xl text-[#111827]">
                        Areas Needing Immediate Attention
                      </h2>
                    </div>
                    <button
                      onClick={() => setActiveTab('analytics')}
                      className="text-xs font-semibold text-[#7C2AE8] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      Full matrix <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {weakAreas.map((gap) => (
                      <div
                        key={gap.id}
                        className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-[#111827]">{gap.name}</span>
                            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-white text-rose-600 border border-rose-200">
                              {gap.current}%
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 mt-1.5 line-clamp-2">{gap.subtitle}</p>
                        </div>
                        <div className="mt-3 pt-2.5 border-t border-rose-100 flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-rose-600 inline-flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            {gap.severity}
                          </span>
                          <button
                            onClick={() => openAreaRoadmap(gap.id)}
                            className="text-xs font-bold text-[#7C2AE8] hover:underline cursor-pointer"
                          >
                            Fix Now →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Middle Row: 6-Area Radar + Progress Bars */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6">
                  <div className="mb-2">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      Where Do I Stand?
                    </p>
                    <h2 className="font-display text-lg text-[#111827]">
                      6-Area Skill Radar vs Baseline
                    </h2>
                  </div>
                  <RadarComparisonChart
                    currentScores={currentScores}
                    baselineScores={baselineScores}
                  />
                </div>

                <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                        How Much Progress Have I Made?
                      </p>
                      <h2 className="font-display text-lg text-[#111827]">
                        Area-by-Area Breakdown (Click any area to open)
                      </h2>
                    </div>
                  </div>
                  <AreaComparisonBars
                    currentScores={currentScores}
                    baselineScores={baselineScores}
                    onSelectArea={openAreaRoadmap}
                  />
                </div>
              </div>

              {/* Bottom Row: Recommended Next Steps + Weekly Consistency */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs font-bold text-[#7C2AE8] uppercase tracking-wider">
                        What Should I Prepare Next?
                      </p>
                      <h2 className="font-display text-lg text-[#111827]">
                        Smart Recommended Next Steps
                      </h2>
                    </div>
                    <button
                      onClick={() => setActiveTab('roadmap')}
                      className="text-xs font-semibold text-[#7C2AE8] hover:underline cursor-pointer"
                    >
                      View all tasks
                    </button>
                  </div>

                  {recommendedTasks.length === 0 ? (
                    <div className="rounded-xl bg-emerald-50 p-5 text-center text-sm text-emerald-700 font-semibold">
                      All roadmap tasks completed! Try a timed Practice Quiz or Mock Interview.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {recommendedTasks.map((task) => {
                        const meta = AREA_META.find((a) => a.id === task.area);
                        return (
                          <div
                            key={task.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-gray-200/80 p-3.5 hover:border-[#7C2AE8]/40 transition-colors"
                          >
                            <button
                              onClick={() => onToggleTask(task.id)}
                              className="flex items-start gap-3 text-left flex-1 cursor-pointer"
                            >
                              <Circle className="w-5 h-5 text-gray-300 hover:text-[#7C2AE8] shrink-0 mt-0.5" />
                              <div>
                                <p className="text-sm font-semibold text-[#111827]">{task.title}</p>
                                <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px]">
                                  <span
                                    className="px-2 py-0.5 rounded-full font-semibold"
                                    style={{ backgroundColor: meta?.bgLight, color: meta?.color }}
                                  >
                                    {meta?.shortName}
                                  </span>
                                  <span className="text-gray-500">{task.difficulty}</span>
                                  <span className="text-gray-400">• ~{task.estMins}m</span>
                                </div>
                              </div>
                            </button>
                            <button
                              onClick={() => openAreaRoadmap(task.area)}
                              className="text-xs font-semibold text-[#7C2AE8] shrink-0 hover:underline cursor-pointer"
                            >
                              Open
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Consistency Widget */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                          Consistency Tracker
                        </p>
                        <h2 className="font-display text-lg text-[#111827]">
                          {totalWeeklyMins} mins this week
                        </h2>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#C7EC73]/60 text-[#111827] text-xs font-bold">
                        Goal: {profile.dailyGoalMins}m/day
                      </span>
                    </div>
                    <WeeklyActivityChart weeklyActivity={weeklyActivity} />
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onLogStudyMinutes(30)}
                      className="flex-1 py-2.5 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      + Log 30m Practice Today
                    </button>
                    <button
                      onClick={() => setActiveTab('assessments')}
                      className="px-4 py-2.5 rounded-xl border border-[#7C2AE8]/40 text-[#7C2AE8] text-xs font-semibold hover:bg-[#F3EBFF]/50 cursor-pointer"
                    >
                      Take Quiz
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================= 6-AREA ROADMAP TAB ================= */}
          {activeTab === 'roadmap' && (
            <div className="space-y-6">
              {/* 6 Area Selector Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {AREA_META.map((area) => {
                  const Icon = ICON_MAP[area.iconName] || Code2;
                  const active = selectedArea === area.id;
                  const score = currentScores[area.id] ?? 0;
                  return (
                    <button
                      key={area.id}
                      onClick={() => setSelectedArea(area.id)}
                      className={`rounded-2xl p-3.5 border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-white border-[#7C2AE8] ring-2 ring-[#7C2AE8]/20 shadow-sm'
                          : 'bg-white border-gray-200/80 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="w-8 h-8 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: area.bgLight, color: area.color }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-sm font-extrabold text-[#111827]">{score}%</span>
                      </div>
                      <p className="text-xs font-bold text-[#111827] truncate">{area.name}</p>
                      <div className="mt-2 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${score}%`, backgroundColor: area.color }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Area Header + Add Custom Task */}
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="font-display text-2xl text-[#111827]">
                        {selectedAreaMeta.name} Roadmap
                      </h2>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-xs font-bold"
                        style={{
                          backgroundColor: selectedAreaMeta.bgLight,
                          color: selectedAreaMeta.color,
                        }}
                      >
                        {currentScores[selectedArea]}% Ready
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {selectedAreaMeta.subtitle} • Baseline: {baselineScores[selectedArea]}%
                    </p>
                  </div>
                  {PRACTICE_QUIZZES[selectedArea] && (
                    <button
                      onClick={() => {
                        setActiveTab('assessments');
                        handleStartQuiz(selectedArea);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#F3EBFF] hover:bg-[#EAE0FF] text-[#7C2AE8] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      Take {selectedAreaMeta.shortName} Skill Check
                    </button>
                  )}
                </div>

                {/* Add Custom Task Form */}
                <form onSubmit={handleCreateTask} className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder={`Add a new ${selectedAreaMeta.name} milestone or topic...`}
                    className="sm:col-span-6 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C2AE8]/40"
                  />
                  <select
                    value={newTaskDiff}
                    onChange={(e) => setNewTaskDiff(e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs font-semibold"
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                  <input
                    type="number"
                    min="10"
                    max="300"
                    value={newTaskMins}
                    onChange={(e) => setNewTaskMins(e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs font-semibold"
                    title="Estimated minutes"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-xs font-bold py-2.5 px-4 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Task
                  </button>
                </form>

                {/* Task List */}
                <div className="mt-5 space-y-2.5">
                  {areaTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                        task.completed
                          ? 'bg-emerald-50/40 border-emerald-200/70'
                          : 'bg-white border-gray-200 hover:border-[#7C2AE8]/40'
                      }`}
                    >
                      <button
                        onClick={() => onToggleTask(task.id)}
                        className="flex items-start gap-3 text-left flex-1 cursor-pointer"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-300 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              task.completed ? 'line-through text-gray-500' : 'text-[#111827]'
                            }`}
                          >
                            {task.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-gray-500">
                            <span className="px-2 py-0.5 rounded-md bg-gray-100 font-semibold text-gray-700">
                              {task.level}
                            </span>
                            <span>{task.difficulty}</span>
                            <span>• ~{task.estMins} mins</span>
                          </div>
                        </div>
                      </button>
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 cursor-pointer"
                        title="Remove task"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Area-Specific Module: Projects Portfolio Builder */}
              {selectedArea === 'projects' && (
                <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 space-y-5">
                  <div>
                    <h3 className="font-display text-xl text-[#111827]">Project Portfolio Tracker</h3>
                    <p className="text-xs text-gray-500">
                      Track deployment status, tech stack, and interview STAR-story readiness for each project.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((p) => (
                      <div key={p.id} className="rounded-xl border border-gray-200 p-4 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#111827]">{p.name}</h4>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                              p.status === 'Deployed'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {p.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">{p.architectureNotes}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {p.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md bg-[#F3EBFF] text-[#7C2AE8] text-[11px] font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                          <button
                            onClick={() => onToggleProjectStar(p.id)}
                            className={`text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                              p.starReady ? 'text-emerald-600' : 'text-gray-500 hover:text-[#7C2AE8]'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {p.starReady ? 'Interview Deep-Dive Ready' : 'Mark Interview-Ready'}
                          </button>
                          {p.githubUrl && (
                            <a
                              href={p.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-gray-500 hover:text-[#7C2AE8] inline-flex items-center gap-1"
                            >
                              Repo <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleCreateProject} className="rounded-xl bg-gray-50 p-4 space-y-3 border border-gray-200/70">
                    <p className="text-xs font-bold text-gray-700">Add New Portfolio Project</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        value={projName}
                        onChange={(e) => setProjName(e.target.value)}
                        placeholder="Project title"
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={projStack}
                        onChange={(e) => setProjStack(e.target.value)}
                        placeholder="Tech stack (comma separated)"
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs"
                      />
                      <select
                        value={projStatus}
                        onChange={(e) => setProjStatus(e.target.value)}
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold"
                      >
                        <option>In Progress</option>
                        <option>Deployed</option>
                      </select>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={projNotes}
                        onChange={(e) => setProjNotes(e.target.value)}
                        placeholder="Key architecture / impact note"
                        className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-[#7C2AE8] text-white text-xs font-bold cursor-pointer"
                      >
                        Add Project
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Area-Specific Module: Mock Interview Log */}
              {selectedArea === 'mockInterviews' && (
                <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 space-y-5">
                  <div>
                    <h3 className="font-display text-xl text-[#111827]">Mock Interview Session Log</h3>
                    <p className="text-xs text-gray-500">
                      Record feedback from peer, mentor, or self-recorded interviews to track confidence over time.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {mockLogs.map((log) => (
                      <div key={log.id} className="rounded-xl border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#111827]">{log.type}</span>
                            <span className="text-xs text-gray-400">• {log.date}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">With: {log.interviewer}</p>
                          <p className="text-xs text-gray-700 mt-1.5">{log.notes}</p>
                        </div>
                        <div className="shrink-0 text-right">
                          <span className="inline-block px-3 py-1 rounded-full bg-[#F3EBFF] text-[#7C2AE8] text-xs font-extrabold">
                            Score: {log.score}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleCreateMockLog} className="rounded-xl bg-gray-50 p-4 space-y-3 border border-gray-200/70">
                    <p className="text-xs font-bold text-gray-700">Log a Completed Mock Interview (+4% area boost)</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <select
                        value={mockType}
                        onChange={(e) => setMockType(e.target.value)}
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold"
                      >
                        <option>Technical (DSA + Core)</option>
                        <option>HR + Behavioral</option>
                        <option>Project Deep-Dive</option>
                        <option>Full Campus Simulation</option>
                      </select>
                      <input
                        type="text"
                        value={mockInterviewer}
                        onChange={(e) => setMockInterviewer(e.target.value)}
                        placeholder="Interviewer / Peer / Self"
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="number"
                        min="10"
                        max="100"
                        value={mockScore}
                        onChange={(e) => setMockScore(e.target.value)}
                        placeholder="Score %"
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold"
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={mockNotes}
                        onChange={(e) => setMockNotes(e.target.value)}
                        placeholder="Key feedback / mistakes to fix next time"
                        className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-[#7C2AE8] text-white text-xs font-bold cursor-pointer"
                      >
                        Save Session
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* ================= PRACTICE & MOCKS TAB ================= */}
          {activeTab === 'assessments' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Interactive Skill Quizzes */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl text-[#111827]">
                      Practice Assessments
                    </h2>
                    <p className="text-xs text-gray-500">
                      Measure real performance with timed checks & instant explanations.
                    </p>
                  </div>
                  {quizStarted && (
                    <span className="px-3 py-1 rounded-full bg-[#F3EBFF] text-[#7C2AE8] text-xs font-bold inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {formatSecs(quizElapsed)}
                    </span>
                  )}
                </div>

                {/* Area Tabs */}
                <div className="flex flex-wrap gap-2">
                  {Object.keys(PRACTICE_QUIZZES).map((areaKey) => {
                    const meta = AREA_META.find((a) => a.id === areaKey);
                    const active = quizArea === areaKey;
                    return (
                      <button
                        key={areaKey}
                        onClick={() => handleStartQuiz(areaKey)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#7C2AE8] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-[#F3EBFF] hover:text-[#7C2AE8]'
                        }`}
                      >
                        {meta?.name} ({PRACTICE_QUIZZES[areaKey].length} Qs)
                      </button>
                    );
                  })}
                </div>

                {!quizStarted ? (
                  <div className="rounded-2xl bg-[#FAFAFF] border border-dashed border-[#7C2AE8]/40 p-6 text-center space-y-3">
                    <Award className="w-10 h-10 text-[#7C2AE8] mx-auto" />
                    <h3 className="text-base font-bold text-[#111827]">
                      Ready to test your {AREA_META.find((a) => a.id === quizArea)?.name} skills?
                    </h3>
                    <p className="text-xs text-gray-600 max-w-md mx-auto">
                      Scoring 75%+ automatically boosts your skill progress in the tracker and logs your assessment history.
                    </p>
                    <button
                      onClick={() => handleStartQuiz(quizArea)}
                      className="px-6 py-2.5 rounded-xl bg-[#7C2AE8] text-white text-xs font-bold cursor-pointer"
                    >
                      Start Assessment
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {currentQuizQuestions.map((q, idx) => {
                      const chosen = quizAnswers[q.id];
                      return (
                        <div key={q.id} className="rounded-xl border border-gray-200 p-4 space-y-2.5">
                          <p className="text-xs sm:text-sm font-semibold text-[#111827]">
                            {idx + 1}. {q.question}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, oIdx) => {
                              let style = 'border-gray-200 text-gray-700 hover:border-gray-300';
                              if (quizSubmitted) {
                                if (oIdx === q.answer) style = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-semibold';
                                else if (chosen === oIdx) style = 'border-rose-400 bg-rose-50 text-rose-700';
                              } else if (chosen === oIdx) {
                                style = 'border-[#7C2AE8] bg-[#F3EBFF] text-[#7C2AE8] font-semibold';
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  disabled={quizSubmitted}
                                  onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                                  className={`text-left text-xs px-3 py-2.5 rounded-lg border transition-all cursor-pointer ${style}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {quizSubmitted && (
                            <p className="text-[11px] text-gray-600 bg-gray-50 rounded-lg p-2.5 border border-gray-100">
                              <strong className="text-[#7C2AE8]">Explanation:</strong> {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}

                    <div className="flex items-center justify-between pt-2">
                      {!quizSubmitted ? (
                        <button
                          onClick={handleSubmitQuiz}
                          className="px-6 py-2.5 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-xs font-bold cursor-pointer"
                        >
                          Submit Assessment
                        </button>
                      ) : (
                        <div className="flex items-center gap-3 w-full justify-between bg-[#F3EBFF] rounded-xl px-4 py-3">
                          <span className="text-xs font-bold text-[#7C2AE8]">
                            Score Recorded:{' '}
                            {Math.round(
                              (currentQuizQuestions.filter((q) => quizAnswers[q.id] === q.answer).length /
                                currentQuizQuestions.length) *
                                100
                            )}
                            %
                          </span>
                          <button
                            onClick={() => handleStartQuiz(quizArea)}
                            className="text-xs font-bold text-[#7C2AE8] underline cursor-pointer"
                          >
                            Retake Quiz
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Quiz History */}
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
                    Recent Assessment History
                  </p>
                  <div className="space-y-2">
                    {quizHistory.slice(0, 4).map((qh) => (
                      <div key={qh.id} className="flex items-center justify-between text-xs bg-gray-50 rounded-lg px-3 py-2">
                        <span className="font-semibold capitalize text-[#111827]">{qh.area}</span>
                        <span className="text-gray-500">{qh.date}</span>
                        <span className="font-bold text-[#7C2AE8]">
                          {qh.correct}/{qh.total} ({qh.score}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mock Interview Prompt Simulator */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 space-y-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-pink-50 text-pink-600 text-[11px] font-bold">
                    Interview Simulator
                  </span>
                  <h2 className="font-display text-xl text-[#111827] mt-1.5">
                    Practice Thinking Out Loud
                  </h2>
                  <p className="text-xs text-gray-500">
                    Rehearse structured answers and log your self-score directly into Mock Interviews.
                  </p>
                </div>

                {(() => {
                  const currentPrompt = MOCK_INTERVIEW_PROMPTS[simIndex];
                  return (
                    <div className="rounded-2xl bg-[#FAFAFF] border border-[#7C2AE8]/20 p-5 space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#7C2AE8]">{currentPrompt.category}</span>
                        <span className="text-gray-400">
                          Prompt {simIndex + 1} of {MOCK_INTERVIEW_PROMPTS.length}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#111827] leading-relaxed">
                        &ldquo;{currentPrompt.prompt}&rdquo;
                      </p>

                      <button
                        onClick={() => setShowSimTips(!showSimTips)}
                        className="text-xs font-semibold text-[#7C2AE8] hover:underline cursor-pointer"
                      >
                        {showSimTips ? 'Hide Answer Framework' : 'Show Answer Framework & Tips'}
                      </button>

                      {showSimTips && (
                        <ul className="space-y-1.5 text-xs text-gray-600 bg-white rounded-xl p-3 border border-gray-200/70">
                          {currentPrompt.tips.map((tip) => (
                            <li key={tip} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="pt-2 border-t border-gray-200/70 space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>Self-Evaluation Confidence</span>
                          <span className="text-[#7C2AE8]">{simSelfScore}%</span>
                        </div>
                        <input
                          type="range"
                          min="20"
                          max="100"
                          step="5"
                          value={simSelfScore}
                          onChange={(e) => setSimSelfScore(Number(e.target.value))}
                          className="w-full accent-[#7C2AE8]"
                        />
                        <div className="flex gap-2 pt-1">
                          <button
                            onClick={() => {
                              onAddMockLog({
                                type: currentPrompt.category,
                                interviewer: 'Interview Simulator',
                                score: simSelfScore,
                                notes: `Practiced: "${currentPrompt.prompt.slice(0, 60)}..."`,
                              });
                              setSimIndex((prev) => (prev + 1) % MOCK_INTERVIEW_PROMPTS.length);
                              setShowSimTips(false);
                            }}
                            className="flex-1 py-2.5 rounded-xl bg-[#7C2AE8] text-white text-xs font-bold cursor-pointer"
                          >
                            Log Practice & Next
                          </button>
                          <button
                            onClick={() => {
                              setSimIndex((prev) => (prev + 1) % MOCK_INTERVIEW_PROMPTS.length);
                              setShowSimTips(false);
                            }}
                            className="px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 cursor-pointer"
                          >
                            Skip
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* ================= ANALYTICS & PROGRESS TAB ================= */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl text-[#111827]">
                    Progress Review & Skill-Gap Matrix
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Compare your starting diagnostic baseline against your current readiness across all 6 placement pillars.
                  </p>
                </div>
                <button
                  onClick={handleCopyReport}
                  className="px-4 py-2.5 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-xs font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  {copiedReport ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedReport ? 'Summary Copied!' : 'Copy Readiness Report'}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6">
                  <h3 className="font-display text-lg text-[#111827] mb-3">
                    Baseline vs Current Shape
                  </h3>
                  <RadarComparisonChart
                    currentScores={currentScores}
                    baselineScores={baselineScores}
                  />
                </div>

                <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6 overflow-x-auto">
                  <h3 className="font-display text-lg text-[#111827] mb-4">
                    Detailed Skill-Gap Table
                  </h3>
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 text-gray-500 text-xs">
                        <th className="py-2.5 pr-3">Preparation Area</th>
                        <th className="py-2.5 px-3">Baseline</th>
                        <th className="py-2.5 px-3">Current</th>
                        <th className="py-2.5 px-3">Gain</th>
                        <th className="py-2.5 pl-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {skillGaps.map((row) => (
                        <tr
                          key={row.id}
                          onClick={() => openAreaRoadmap(row.id)}
                          className="hover:bg-gray-50 cursor-pointer"
                        >
                          <td className="py-3 pr-3 font-bold text-[#111827]">{row.name}</td>
                          <td className="py-3 px-3 text-gray-500">{row.baseline}%</td>
                          <td className="py-3 px-3 font-bold text-[#111827]">{row.current}%</td>
                          <td className="py-3 px-3 font-semibold text-emerald-600">
                            {row.delta >= 0 ? `+${row.delta}%` : `${row.delta}%`}
                          </td>
                          <td className="py-3 pl-3">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                row.severity === 'Critical Gap'
                                  ? 'bg-rose-100 text-rose-700'
                                  : row.severity === 'Needs Focus'
                                  ? 'bg-amber-100 text-amber-700'
                                  : row.severity === 'Developing'
                                  ? 'bg-[#F3EBFF] text-[#7C2AE8]'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              {row.severity}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= CONSISTENCY & FOCUS TIMER TAB ================= */}
          {activeTab === 'planner' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Focus Timer */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 text-center space-y-5">
                <div>
                  <span className="px-3 py-1 rounded-full bg-[#F3EBFF] text-[#7C2AE8] text-xs font-bold">
                    Deep Study Timer
                  </span>
                  <h2 className="font-display text-2xl text-[#111827] mt-2">
                    Build Daily Consistency
                  </h2>
                </div>

                <div className="flex justify-center gap-2">
                  {[
                    { label: '15m Sprint', secs: 15 * 60 },
                    { label: '25m Pomodoro', secs: 25 * 60 },
                    { label: '45m Deep Work', secs: 45 * 60 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => {
                        setTimerRunning(false);
                        setTimerDuration(preset.secs);
                        setTimerLeft(preset.secs);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        timerDuration === preset.secs
                          ? 'bg-[#7C2AE8] text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="py-6">
                  <span className="font-display text-5xl sm:text-6xl text-[#111827] tracking-tight">
                    {formatSecs(timerLeft)}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => setTimerRunning(!timerRunning)}
                    className="px-6 py-3 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {timerRunning ? 'Pause' : 'Start Focus'}
                  </button>
                  <button
                    onClick={() => {
                      setTimerRunning(false);
                      setTimerLeft(timerDuration);
                    }}
                    className="p-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 cursor-pointer"
                    aria-label="Reset timer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => onLogStudyMinutes(Math.max(15, Math.round(timerDuration / 60)))}
                  className="w-full py-2.5 rounded-xl bg-[#C7EC73] hover:bg-[#b8e25b] text-[#111827] text-xs font-bold cursor-pointer transition-colors"
                >
                  Log {Math.round(timerDuration / 60)}m Session to Today&apos;s Streak
                </button>
              </div>

              {/* Weekly Activity & Habit Log */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-xl text-[#111827]">
                      Weekly Consistency Log
                    </h3>
                    <p className="text-xs text-gray-500">
                      Current streak: {profile.streakDays} consecutive days • Daily target: {profile.dailyGoalMins} mins
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-amber-600 font-bold text-sm">
                    <Flame className="w-5 h-5" />
                    {profile.streakDays} Days
                  </div>
                </div>

                <WeeklyActivityChart weeklyActivity={weeklyActivity} />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[15, 30, 60, 90].map((mins) => (
                    <button
                      key={mins}
                      onClick={() => onLogStudyMinutes(mins)}
                      className="py-2.5 rounded-xl border border-gray-200 hover:border-[#7C2AE8] hover:bg-[#F3EBFF]/40 text-xs font-bold text-[#111827] cursor-pointer transition-colors"
                    >
                      + {mins} mins today
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 px-2 py-1.5 flex items-center justify-around z-30">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] font-semibold ${
                active ? 'text-[#7C2AE8]' : 'text-gray-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>

      {/* Goals & Diagnostic Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-login-modal p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl text-[#111827]">Goals & Profile Settings</h3>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1.5 rounded-full bg-gray-100 text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Target Role</label>
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm"
                >
                  {TARGET_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Daily Study Goal ({editGoal} mins)
                </label>
                <input
                  type="range"
                  min="30"
                  max="240"
                  step="15"
                  value={editGoal}
                  onChange={(e) => setEditGoal(Number(e.target.value))}
                  className="w-full accent-[#7C2AE8]"
                />
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                onClick={() => {
                  onUpdateProfile({ targetRole: editRole, dailyGoalMins: editGoal });
                  setShowSettings(false);
                }}
                className="w-full py-2.5 rounded-xl bg-[#7C2AE8] text-white text-xs font-bold cursor-pointer"
              >
                Save Goal Preferences
              </button>
              <button
                onClick={() => {
                  setShowSettings(false);
                  onRetakeOnboarding();
                }}
                className="w-full py-2.5 rounded-xl bg-[#F3EBFF] text-[#7C2AE8] text-xs font-bold cursor-pointer"
              >
                Retake Diagnostic Survey & Baseline Check
              </button>
              <button
                onClick={() => {
                  onResetDemo();
                  setShowSettings(false);
                }}
                className="w-full py-2.5 rounded-xl border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50 cursor-pointer"
              >
                Reset to Demo Student (70/35/60/50/80/20)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
