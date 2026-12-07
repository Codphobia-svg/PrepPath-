import React, { useState, useEffect } from 'react';
import {
  Target,
  Blocks,
  Search,
  Lightbulb,
  BarChart3,
  FileSearch,
  Trophy,
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  Flame,
  Sparkles,
  LayoutDashboard,
} from 'lucide-react';
import {
  HeroIllustration,
  HowItWorksIllustration,
  WhyPrepPathIllustration,
} from './Illustrations';

const DASHBOARD_SLIDES = [
  {
    title: '6-Area Readiness Overview',
    badge: 'Live Progress',
    content: (
      <div className="space-y-3">
        <div className="flex items-center justify-between bg-[#F3EBFF] rounded-xl p-3">
          <div>
            <p className="text-[11px] font-semibold text-[#7C2AE8] uppercase tracking-wide">
              Placement Readiness
            </p>
            <p className="font-display text-2xl text-[#111827]">62%</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white text-[#7C2AE8] text-xs font-semibold shadow-sm">
            +12% vs baseline
          </span>
        </div>
        {[
          { label: 'Aptitude', pct: 74, color: '#7C2AE8' },
          { label: 'DSA', pct: 46, color: '#6366F1' },
          { label: 'Core Subjects', pct: 65, color: '#0EA5E9' },
          { label: 'Projects', pct: 84, color: '#F59E0B' },
          { label: 'Mock Interviews', pct: 34, color: '#EC4899' },
        ].map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex justify-between text-xs font-semibold text-gray-700">
              <span>{item.label}</span>
              <span>{item.pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${item.pct}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Skill-Gap & Next Steps',
    badge: 'Actionable Clarity',
    content: (
      <div className="space-y-2.5">
        <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-pink-700">Critical Gap: Mock Interviews (34%)</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-pink-600">
              Priority 1
            </span>
          </div>
          <p className="text-[11px] text-gray-600 mt-1">
            Complete 2 live coding think-aloud sessions to boost readiness by +9%.
          </p>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-700">Needs Focus: DSA (46%)</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-indigo-600">
              Priority 2
            </span>
          </div>
          <p className="text-[11px] text-gray-600 mt-1">
            Next up: Recursion, Backtracking & Binary Search roadmap module.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-emerald-700">Strength: Projects (84%)</p>
            <p className="text-[11px] text-gray-600">2 flagship projects documented</p>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
        </div>
      </div>
    ),
  },
  {
    title: 'Consistency & Mock Scores',
    badge: '6-Day Streak',
    content: (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl bg-amber-50 border border-amber-200 p-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-bold text-gray-900">6 Day Study Streak</p>
              <p className="text-[11px] text-gray-500">90 mins daily goal active</p>
            </div>
          </div>
          <span className="text-xs font-bold text-amber-700">585m / wk</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 items-end h-24 pt-2 px-1">
          {[55, 80, 68, 92, 60, 100, 42].map((h, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1 h-full justify-end">
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-[#7C2AE8] to-[#C4A5F7]"
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] text-gray-400">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function LandingPage({ onOpenAuth, onTryDemo, isLoggedIn, onGoToDashboard }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % DASHBOARD_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', active: true },
    { label: 'About', href: '#about' },
    { label: 'Features', href: '#features' },
    { label: 'How it Works', href: '#how-it-works' },
    { label: 'Why PrepPath', href: '#why-preppath' },
  ];

  const steps = [
    {
      icon: Target,
      title: 'Set Your Goal',
      desc: "Target the role you're aiming for. Choose your focus areas and set a baseline based on your current preparation.",
    },
    {
      icon: Blocks,
      title: 'Build Your Path',
      desc: 'Follow a structured path designed for placement readiness across Aptitude, DSA, Core CS, Projects, and Interviews.',
    },
    {
      icon: Search,
      title: 'Track Your Progress',
      desc: 'Record what you study daily and update your milestones to see your progress clearly.',
    },
    {
      icon: Lightbulb,
      title: 'Understand & Improve',
      desc: 'Spot your weak areas early, adjust your focus, and measure readiness over time.',
    },
  ];

  const features = [
    {
      icon: Lightbulb,
      title: 'Know Your Path',
      desc: 'A clear roadmap for your placement journey.',
    },
    {
      icon: Search,
      title: 'Track Your Progress',
      desc: 'Turn preparation into something you can see.',
    },
    {
      icon: BarChart3,
      title: 'Measure Performance',
      desc: "Because being busy doesn't always mean improving.",
    },
    {
      icon: FileSearch,
      title: 'Discover Your Gaps',
      desc: 'Know where you need to improve.',
    },
    {
      icon: Blocks,
      title: 'Build Consistency',
      desc: 'Preparation works better when you keep showing up.',
    },
    {
      icon: Trophy,
      title: 'Be Placement-Ready',
      desc: 'Prepare beyond just aptitude and coding.',
    },
  ];

  const whyCards = [
    {
      title: 'Clarity, Not Confusion',
      desc: "Know what you've prepared, what's missing, and what comes next.",
    },
    {
      title: 'Progress You Can See',
      desc: 'Your preparation becomes measurable through progress, performance, consistency, and improvement.',
    },
    {
      title: 'Focus on What Matters',
      desc: 'PrepPath helps you identify gaps and weaker areas, so your preparation time can be directed where it is needed most.',
    },
    {
      title: 'Honest & Student-Centered',
      desc: 'A clear picture of your preparation. Your progress is based on what you actually track and accomplish.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111827] overflow-x-hidden">
      {/* Header / Floating Pill Navbar matching Image 2 */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="flex flex-col leading-tight shrink-0">
            <span className="font-display text-2xl sm:text-[26px] text-[#7C2AE8] tracking-tight">
              PrepPath
            </span>
            <span className="text-[10px] font-medium text-gray-500 -mt-0.5">
              Your preparation. Your progress. Your path.
            </span>
          </a>

          {/* Center Floating Pill Nav (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 bg-white shadow-nav rounded-full px-3 py-1.5 border border-gray-100">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  link.active
                    ? 'text-[#7C2AE8] font-semibold bg-[#F3EBFF]/60'
                    : 'text-gray-700 hover:text-[#7C2AE8] hover:bg-gray-50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={onTryDemo}
              title="Launch Interactive Demo Workspace"
              className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-[#F3EBFF] text-gray-700 hover:text-[#7C2AE8] text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Live Demo</span>
            </button>
            {isLoggedIn ? (
              <button
                onClick={onGoToDashboard}
                className="px-6 py-2.5 rounded-full bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
              >
                Dashboard
              </button>
            ) : (
              <button
                onClick={() => onOpenAuth('login')}
                className="px-6 py-2.5 rounded-full bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
              >
                Log In
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-2 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-[#F3EBFF] hover:text-[#7C2AE8]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onTryDemo();
                }}
                className="w-full py-2.5 rounded-xl bg-gray-100 text-gray-800 text-sm font-semibold"
              >
                Explore Live Demo
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (isLoggedIn) onGoToDashboard();
                  else onOpenAuth('login');
                }}
                className="w-full py-2.5 rounded-full bg-[#7C2AE8] text-white text-sm font-semibold"
              >
                {isLoggedIn ? 'Go to Dashboard' : 'Log In / Sign Up'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-10 pb-16 sm:pt-14 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] leading-[1.15] tracking-tight max-w-4xl mx-auto">
          Stop Preparing Randomly.{' '}
          <span className="text-[#7C2AE8]">Start Preparing With a Plan.</span>
        </h1>
        <p className="mt-5 text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
          PrepPath helps students track and organize their placement preparation across
          Aptitude, DSA, Core Subjects, Communication, Projects, and Mock Interviews all in one place.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={() => (isLoggedIn ? onGoToDashboard() : onOpenAuth('signup'))}
            className="px-7 py-3 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-sm font-semibold shadow-md shadow-[#7C2AE8]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            Start Your PrepPath
          </button>
          <a
            href="#how-it-works"
            className="px-7 py-3 rounded-xl bg-white border border-[#7C2AE8]/50 hover:border-[#7C2AE8] text-[#7C2AE8] hover:bg-[#F3EBFF]/40 text-sm font-semibold transition-all cursor-pointer"
          >
            See How It Works
          </a>
        </div>

        {/* Hero Illustration with Floating Callouts */}
        <HeroIllustration />
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100 bg-gradient-to-b from-white to-[#FAFAFF]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Interactive Dashboard Preview Carousel */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-card-soft p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C2AE8]" />
                  <h3 className="text-sm font-bold text-[#111827]">
                    {DASHBOARD_SLIDES[activeSlide].title}
                  </h3>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F3EBFF] text-[#7C2AE8]">
                  {DASHBOARD_SLIDES[activeSlide].badge}
                </span>
              </div>
              <div className="min-h-[240px] flex flex-col justify-center">
                {DASHBOARD_SLIDES[activeSlide].content}
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Interactive Dashboard Preview</span>
                <button
                  onClick={onTryDemo}
                  className="text-[#7C2AE8] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Open full view <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 3 Carousel Dots matching Image 2 */}
            <div className="flex items-center justify-center gap-2.5 mt-5">
              {DASHBOARD_SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Preview slide ${idx + 1}`}
                  className={`h-3 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? 'w-7 bg-[#7C2AE8]' : 'w-3 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: About Us Text matching Image 2 */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-semibold text-[#7C2AE8]">About Us</p>
            <h2 className="font-display text-2xl sm:text-4xl text-[#111827] leading-snug">
              Placement preparation shouldn&apos;t feel like a maze.
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              <p>
                Students have access to more preparation resources than ever.
                <br />
                But having resources isn&apos;t the same as having a clear preparation path.
              </p>
              <p>
                Most students practice DSA questions, complete aptitude tests, watch interview videos, build
                projects — and still wonder:
                <br />
                <strong className="text-[#111827]">&ldquo;Am I actually prepared?&rdquo;</strong>
              </p>
              <p className="pt-1">
                That&apos;s where PrepPath comes in.
                <br />
                PrepPath is designed to help students organize their preparation, track their progress,
                understand their performance, and identify what needs attention.
                <br />
                It&apos;s not another course platform. It&apos;s not a placement guarantee.{' '}
                <span className="text-[#7C2AE8] font-semibold">It&apos;s your preparation companion.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Illustration */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <HowItWorksIllustration />
          </div>

          {/* Right 4 Steps */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-sm font-semibold text-gray-600">How It Works ?</p>
            <h2 className="font-display text-2xl sm:text-4xl text-[#111827] mt-1.5 leading-snug">
              From preparation to progress in{' '}
              <span className="text-[#7C2AE8]">four simple steps.</span>
            </h2>

            <div className="mt-8 divide-y divide-gray-200">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#F3EBFF] text-[#7C2AE8] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#111827]">{step.title}</h3>
                      <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100 bg-[#FAFAFF]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Heading */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-semibold text-gray-600">Features</p>
            <h2 className="font-display text-2xl sm:text-4xl text-[#111827] leading-snug">
              Your placement preparation, finally in{' '}
              <span className="text-[#7C2AE8]">one place.</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              PrepPath helps you plan, track, measure, and improve your placement preparation — so you
              always know where you are and what to work on next.
            </p>
            <div className="pt-2">
              <button
                onClick={onTryDemo}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C2AE8] hover:text-[#6318C9] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Explore all 6 modules in the interactive tracker
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right 3x2 Feature Grid matching Image 2 */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white rounded-2xl p-5 shadow-card-soft border border-gray-100 text-center flex flex-col items-center hover:-translate-y-1 transition-transform"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F3EBFF] text-[#7C2AE8] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#7C2AE8]">{feat.title}</h3>
                  <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why PrepPath Section */}
      <section id="why-preppath" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 4 Cards */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-sm font-semibold text-gray-600">Why PrepPath?</p>
              <h2 className="font-display text-2xl sm:text-4xl text-[#111827] mt-1 leading-snug">
                Because preparing is easier when you know{' '}
                <span className="text-[#7C2AE8]">where you stand.</span>
              </h2>
            </div>

            <div className="space-y-3.5">
              {whyCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-xl border border-gray-200/80 shadow-sm px-5 py-4 hover:border-[#7C2AE8]/40 transition-colors"
                >
                  <h3 className="text-sm font-bold text-[#111827]">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Illustration */}
          <div className="lg:col-span-6">
            <WhyPrepPathIllustration />
          </div>
        </div>
      </section>

      {/* Final CTA Section matching Image 2 */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100 bg-gradient-to-b from-white to-[#F3EBFF]/35 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-4xl text-[#111827]">
            You bring the Effort.{' '}
            <span className="text-[#7C2AE8]">PrepPath brings the clarity.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Plan your preparation. Track your journey. Understand your progress. Keep moving forward.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => (isLoggedIn ? onGoToDashboard() : onOpenAuth('signup'))}
              className="px-8 py-3 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-sm font-semibold shadow-md shadow-[#7C2AE8]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Start Your PrepPath
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8 px-4 sm:px-6 lg:px-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg text-[#7C2AE8]">PrepPath</span>
            <span>• Placement Preparation Tracker</span>
          </div>
          <p>Your preparation. Your progress. Your path.</p>
          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-[#7C2AE8]">About</a>
            <a href="#features" className="hover:text-[#7C2AE8]">Features</a>
            <button onClick={onTryDemo} className="hover:text-[#7C2AE8] cursor-pointer">
              Live Demo
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
