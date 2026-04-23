import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Network, ArrowRight } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useAppStore } from '../store';

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language, setLanguage } = useAppStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      navigate('/dashboard');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-blue-100 selection:text-blue-900">
      <div className="absolute top-4 right-4 flex bg-gray-200/50 rounded-md p-0.5">
        <button 
          onClick={() => setLanguage('en')}
          className={`px-2 py-1 text-xs font-medium rounded-sm ${language === 'en' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
        >EN</button>
        <button 
          onClick={() => setLanguage('vi')}
          className={`px-2 py-1 text-xs font-medium rounded-sm ${language === 'vi' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
        >VN</button>
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex items-center justify-center space-x-2 mb-8">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-900"><path d="M2 20h20M5 20v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M3 7l9-4 9 4v10l-9 4-9-4V7z"/></svg>
          <span className="font-bold text-gray-900 tracking-tight text-3xl">NetStudio<span className="text-blue-600 ml-0.5">AI</span></span>
        </Link>
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
          {isLogin ? t.auth.welcomeBack : t.auth.createAccount}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          {isLogin ? t.auth.noAccount : t.auth.hasAccount}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="font-semibold text-blue-600 hover:text-blue-500 transition-colors focus:outline-none"
          >
            {isLogin ? t.auth.signUpFree : t.auth.signInInstead}
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-gray-200 sm:rounded-xl sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">{t.auth.workspaceName}</label>
                <div className="mt-2">
                  <input
                    type="text"
                    required
                    className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                    placeholder="Acme Corp"
                  />
                </div>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium leading-6 text-gray-900">{t.auth.emailAddr}</label>
              <div className="mt-2">
                <input
                  type="email"
                  autoComplete="email"
                  required
                  className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium leading-6 text-gray-900">{t.auth.password}</label>
              <div className="mt-2">
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                   placeholder="••••••••"
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                  />
                  <label htmlFor="remember-me" className="ml-3 block text-sm leading-6 text-gray-900">
                    {t.auth.rememberMe}
                  </label>
                </div>

                <div className="text-sm leading-6">
                  <a href="#" className="font-semibold text-blue-600 hover:text-blue-500">
                    {t.auth.forgotPwd}
                  </a>
                </div>
              </div>
            )}

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
              >
                {isLogin ? t.auth.signIn : t.auth.createAccBtn}
              </button>
            </div>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm font-medium leading-6">
                <span className="bg-white px-6 text-gray-500">{t.auth.continueWith}</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <button className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:ring-transparent transition-colors">
                 <span>Google</span>
              </button>
              <button className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:ring-transparent transition-colors">
                 <span>GitHub</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center text-xs text-gray-500">
           {t.auth.byContinuing} <a href="#" className="underline hover:text-gray-800">{t.auth.tos}</a> {t.auth.and} <a href="#" className="underline hover:text-gray-800">{t.auth.privacy}</a>.
        </div>
      </div>
    </div>
  );
};
