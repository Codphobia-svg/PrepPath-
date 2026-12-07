import React, { useState } from 'react';
import { X, Eye, EyeOff, Sparkles, CheckCircle2 } from 'lucide-react';
import { LoginIllustration } from './Illustrations';

export default function AuthModal({ initialMode = 'login', onClose, onLoginSuccess, onSignUpSuccess, onUseDemo }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    if (mode === 'signup') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      onSignUpSuccess({ name: name.trim(), email: email.trim() });
    } else {
      onLoginSuccess({ email: email.trim() });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-[880px] bg-white rounded-[28px] shadow-login-modal p-6 sm:p-10 my-auto">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Illustration matching Image 1 */}
          <div className="hidden md:flex md:col-span-6 items-center justify-center">
            <LoginIllustration />
          </div>

          {/* Right Form matching Image 1 */}
          <div className="md:col-span-6 max-w-sm mx-auto w-full">
            <div className="text-center mb-6">
              <h2 className="font-display text-2xl sm:text-[26px] text-[#7C2AE8] tracking-wide">
                {mode === 'login' ? 'Login' : 'Sign Up'}
              </h2>
              <div className="w-14 h-1 bg-[#7C2AE8] rounded-full mx-auto mt-1.5" />
            </div>

            {error && (
              <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            {forgotNotice && (
              <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Password reset link simulated! You can sign in or try the demo account below.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-[#111827] mb-1.5">
                    Full Name :
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full rounded-xl bg-[#EAECEF] px-4 py-3 text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C2AE8]/50"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#111827] mb-1.5">
                  Email Id :
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="abc123@gmail.com"
                  className="w-full rounded-xl bg-[#EAECEF] px-4 py-3 text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C2AE8]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111827] mb-1.5">
                  Password:
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="************"
                    className="w-full rounded-xl bg-[#EAECEF] px-4 py-3 pr-10 text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C2AE8]/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setForgotNotice(true)}
                    className="mt-1.5 text-[11px] font-semibold text-[#0284C7] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#7C2AE8] hover:bg-[#6318C9] text-white text-sm font-bold shadow-md shadow-[#7C2AE8]/20 transition-all cursor-pointer"
              >
                {mode === 'login' ? 'Login' : 'Create Account & Take Assessment'}
              </button>
            </form>

            {/* Quick Demo Student shortcut */}
            <button
              type="button"
              onClick={onUseDemo}
              className="mt-3 w-full py-2.5 rounded-xl bg-[#F3EBFF] hover:bg-[#EAE0FF] text-[#7C2AE8] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              One-Click Demo Student (70 / 35 / 60 / 50 / 80 / 20)
            </button>

            {/* Divider matching Image 1 */}
            <div className="my-5 flex items-center gap-3 text-[11px] font-semibold text-gray-500">
              <div className="h-px flex-1 bg-gray-300" />
              <span>or {mode === 'login' ? 'login' : 'sign up'} with</span>
              <div className="h-px flex-1 bg-gray-300" />
            </div>

            {/* 3 Social Icon Tiles matching Image 1 */}
            <div className="flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={onUseDemo}
                title="Continue with Google"
                className="w-11 h-11 rounded-lg bg-[#E5E7EB] hover:bg-[#F3EBFF] hover:text-[#7C2AE8] text-gray-700 font-bold text-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                G
              </button>
              <button
                type="button"
                onClick={onUseDemo}
                title="Continue with GitHub"
                className="w-11 h-11 rounded-lg bg-[#E5E7EB] hover:bg-[#F3EBFF] hover:text-[#7C2AE8] text-gray-700 font-bold text-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                GH
              </button>
              <button
                type="button"
                onClick={onUseDemo}
                title="Continue with LinkedIn"
                className="w-11 h-11 rounded-lg bg-[#E5E7EB] hover:bg-[#F3EBFF] hover:text-[#7C2AE8] text-gray-700 font-bold text-xs flex items-center justify-center transition-colors cursor-pointer"
              >
                in
              </button>
            </div>

            {/* Bottom Switch Link matching Image 1 */}
            <div className="mt-6 flex items-center gap-2 text-[11px] font-semibold text-gray-600">
              <div className="h-px flex-1 bg-gray-300" />
              <p>
                {mode === 'login' ? "Don't have an Account? " : 'Already have an Account? '}
                <button
                  type="button"
                  onClick={() => {
                    setMode(mode === 'login' ? 'signup' : 'login');
                    setError('');
                  }}
                  className="text-[#0284C7] hover:underline font-bold cursor-pointer"
                >
                  {mode === 'login' ? 'Sign Up' : 'Login'}
                </button>
              </p>
              <div className="h-px flex-1 bg-gray-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
