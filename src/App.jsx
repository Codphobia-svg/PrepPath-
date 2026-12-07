import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';
import OnboardingModal from './components/OnboardingModal';
import DashboardApp from './components/DashboardApp';
import {
  AREA_META,
  DEMO_USER_STATE,
  INITIAL_TASKS,
  INITIAL_PROJECTS,
  INITIAL_MOCK_LOGS,
  computeAreaScore,
} from './data/prepData';

const STORAGE_KEY = 'preppath_state_v1';

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Ignore storage errors
  }
  return {
    view: 'landing',
    isLoggedIn: false,
    data: DEMO_USER_STATE,
  };
}

export default function App() {
  const [store, setStore] = useState(loadInitialState);
  const [authModal, setAuthModal] = useState(null); // 'login' | 'signup' | null
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage errors
    }
  }, [store]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 3000);
  };

  const recalculateAllScores = (tasks, baselineScores, currentScores, boostArea = null, boostDelta = 0) => {
    const updated = { ...currentScores };
    AREA_META.forEach((area) => {
      const taskDerived = computeAreaScore(area.id, tasks, baselineScores[area.id]);
      if (boostArea === area.id) {
        updated[area.id] = Math.max(10, Math.min(100, Math.max(taskDerived, (updated[area.id] ?? 0) + boostDelta)));
      } else {
        updated[area.id] = Math.max(taskDerived, updated[area.id] ?? taskDerived);
      }
    });
    return updated;
  };

  const handleUseDemo = () => {
    setAuthModal(null);
    setShowOnboarding(false);
    setStore({
      view: 'dashboard',
      isLoggedIn: true,
      data: DEMO_USER_STATE,
    });
    notify('Signed in as Demo Student (Aarav Sharma)');
  };

  const handleLoginSuccess = ({ email }) => {
    setAuthModal(null);
    setStore((prev) => ({
      ...prev,
      view: 'dashboard',
      isLoggedIn: true,
      data: {
        ...prev.data,
        profile: {
          ...prev.data.profile,
          email,
        },
      },
    }));
    notify('Welcome back to PrepPath!');
  };

  const handleSignUpSuccess = ({ name, email }) => {
    setAuthModal(null);
    setStore((prev) => ({
      ...prev,
      isLoggedIn: true,
      data: {
        ...prev.data,
        profile: {
          ...prev.data.profile,
          name,
          email,
          streakDays: 1,
          onboardingCompleted: false,
        },
        tasks: INITIAL_TASKS.map((t) => ({ ...t, completed: false })),
        projects: INITIAL_PROJECTS,
        mockLogs: [],
        quizHistory: [],
      },
    }));
    setShowOnboarding(true);
  };

  const handleOnboardingComplete = ({ profileUpdates, baselineScores }) => {
    setShowOnboarding(false);
    setStore((prev) => {
      const nextTasks = prev.data.tasks;
      const nextCurrent = {};
      AREA_META.forEach((a) => {
        nextCurrent[a.id] = baselineScores[a.id];
      });
      return {
        ...prev,
        view: 'dashboard',
        isLoggedIn: true,
        data: {
          ...prev.data,
          profile: {
            ...prev.data.profile,
            ...profileUpdates,
          },
          baselineScores,
          currentScores: recalculateAllScores(nextTasks, baselineScores, nextCurrent),
        },
      };
    });
    notify('Personalized PrepPath dashboard generated!');
  };

  const handleToggleTask = (taskId) => {
    setStore((prev) => {
      const target = prev.data.tasks.find((t) => t.id === taskId);
      const nextTasks = prev.data.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      const nextScores = { ...prev.data.currentScores };
      if (target) {
        const delta = !target.completed ? 4 : -4;
        const computed = computeAreaScore(
          target.area,
          nextTasks,
          prev.data.baselineScores[target.area]
        );
        nextScores[target.area] = Math.max(
          10,
          Math.min(100, Math.round((computed + (nextScores[target.area] + delta)) / 2))
        );
      }
      return {
        ...prev,
        data: {
          ...prev.data,
          tasks: nextTasks,
          currentScores: nextScores,
        },
      };
    });
  };

  const handleAddTask = ({ area, title, level, difficulty, estMins }) => {
    const newTask = {
      id: `custom-${Date.now()}`,
      area,
      title,
      level,
      difficulty,
      estMins,
      completed: false,
    };
    setStore((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        tasks: [newTask, ...prev.data.tasks],
      },
    }));
    notify('Added task to your roadmap!');
  };

  const handleDeleteTask = (taskId) => {
    setStore((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        tasks: prev.data.tasks.filter((t) => t.id !== taskId),
      },
    }));
  };

  const handleAddProject = ({ name, stack, status, architectureNotes }) => {
    const newProj = {
      id: `proj-${Date.now()}`,
      name,
      stack,
      status,
      architectureNotes,
      starReady: false,
    };
    setStore((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        projects: [newProj, ...prev.data.projects],
        currentScores: {
          ...prev.data.currentScores,
          projects: Math.min(100, (prev.data.currentScores.projects ?? 50) + 4),
        },
      },
    }));
    notify('Project added & Projects readiness updated!');
  };

  const handleToggleProjectStar = (projId) => {
    setStore((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        projects: prev.data.projects.map((p) =>
          p.id === projId ? { ...p, starReady: !p.starReady } : p
        ),
      },
    }));
  };

  const handleAddMockLog = ({ type, interviewer, score, notes }) => {
    const entry = {
      id: `mock-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      type,
      interviewer,
      score,
      notes,
    };
    setStore((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        mockLogs: [entry, ...prev.data.mockLogs],
        currentScores: {
          ...prev.data.currentScores,
          mockInterviews: Math.min(100, (prev.data.currentScores.mockInterviews ?? 20) + 5),
        },
      },
    }));
    notify('Mock interview logged! (+5% Mock Interviews readiness)');
  };

  const handleRecordQuiz = ({ area, score, total, correct }) => {
    const entry = {
      id: `qh-${Date.now()}`,
      area,
      score,
      total,
      correct,
      date: new Date().toISOString().slice(0, 10),
    };
    const boost = score >= 75 ? 5 : score >= 50 ? 2 : 0;
    setStore((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        quizHistory: [entry, ...prev.data.quizHistory],
        currentScores: {
          ...prev.data.currentScores,
          [area]: Math.min(100, (prev.data.currentScores[area] ?? 40) + boost),
        },
      },
    }));
    notify(boost > 0 ? `Assessment saved! (+${boost}% ${area} boost)` : 'Assessment saved!');
  };

  const handleLogStudyMinutes = (mins) => {
    setStore((prev) => {
      const updatedWeek = prev.data.weeklyActivity.map((d, idx) =>
        idx === prev.data.weeklyActivity.length - 1
          ? { ...d, mins: d.mins + mins, tasks: d.tasks + 1 }
          : d
      );
      return {
        ...prev,
        data: {
          ...prev.data,
          weeklyActivity: updatedWeek,
          profile: {
            ...prev.data.profile,
            streakDays: Math.max(1, prev.data.profile.streakDays),
          },
        },
      };
    });
    notify(`Logged +${mins} mins to today's consistency streak!`);
  };

  const handleUpdateProfile = (updates) => {
    setStore((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        profile: {
          ...prev.data.profile,
          ...updates,
        },
      },
    }));
    notify('Goal preferences updated!');
  };

  const handleResetDemo = () => {
    setStore({
      view: 'dashboard',
      isLoggedIn: true,
      data: DEMO_USER_STATE,
    });
    notify('Reset to Demo Student baseline (70/35/60/50/80/20)');
  };

  const handleLogout = () => {
    setStore((prev) => ({
      ...prev,
      view: 'landing',
      isLoggedIn: false,
    }));
    notify('Signed out safely');
  };

  return (
    <>
      {store.view === 'landing' ? (
        <LandingPage
          isLoggedIn={store.isLoggedIn}
          onOpenAuth={(mode) => setAuthModal(mode)}
          onTryDemo={handleUseDemo}
          onGoToDashboard={() => setStore((prev) => ({ ...prev, view: 'dashboard' }))}
        />
      ) : (
        <DashboardApp
          appState={store.data}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
          onAddProject={handleAddProject}
          onToggleProjectStar={handleToggleProjectStar}
          onAddMockLog={handleAddMockLog}
          onRecordQuiz={handleRecordQuiz}
          onLogStudyMinutes={handleLogStudyMinutes}
          onUpdateProfile={handleUpdateProfile}
          onRetakeOnboarding={() => setShowOnboarding(true)}
          onResetDemo={handleResetDemo}
          onBackToLanding={() => setStore((prev) => ({ ...prev, view: 'landing' }))}
          onLogout={handleLogout}
        />
      )}

      {authModal && (
        <AuthModal
          initialMode={authModal}
          onClose={() => setAuthModal(null)}
          onLoginSuccess={handleLoginSuccess}
          onSignUpSuccess={handleSignUpSuccess}
          onUseDemo={handleUseDemo}
        />
      )}

      {showOnboarding && (
        <OnboardingModal
          initialProfile={store.data.profile}
          onComplete={handleOnboardingComplete}
          onCancel={() => {
            setShowOnboarding(false);
            setStore((prev) => ({ ...prev, view: 'dashboard' }));
          }}
        />
      )}

      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 bg-[#111827] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-[#C7EC73] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
