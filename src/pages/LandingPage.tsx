import React from 'react';
import { Link } from 'react-router-dom';
import { Network, ArrowRight, Zap, Shield, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useAppStore } from '../store';

export const LandingPage = () => {
  const { t } = useTranslation();
  const { language, setLanguage } = useAppStore();

  return (
    <div className="min-h-screen bg-gray-50 selection:bg-blue-100 selection:text-blue-900">
      <header className="fixed top-0 inset-x-0 bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-[56px] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-900"><path d="M2 20h20M5 20v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M3 7l9-4 9 4v10l-9 4-9-4V7z"/></svg>
            <span className="font-bold text-gray-900 text-[18px]">NetStudio<span className="text-blue-600">AI</span></span>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">{t.nav.features}</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">{t.nav.pricing}</a>
            <a href="#docs" className="hover:text-gray-900 transition-colors">{t.nav.docs}</a>
          </nav>
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-md p-0.5">
              <button 
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-xs font-medium rounded-sm ${language === 'en' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
              >EN</button>
              <button 
                onClick={() => setLanguage('vi')}
                className={`px-2 py-1 text-xs font-medium rounded-sm ${language === 'vi' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
              >VN</button>
            </div>
            <Link to="/auth" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">{t.nav.signIn}</Link>
            <Link to="/auth" className="text-sm font-medium px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm active:shadow-none">
              {t.nav.startFree}
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full text-blue-700 text-sm font-medium mb-8">
            <SparklesIcon className="w-4 h-4" />
            <span>{t.landing.heroBadge}</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-tight mb-6 whitespace-pre-line">
            {t.landing.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            {t.landing.heroDesc}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/auth" className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white rounded-xl font-medium text-lg hover:bg-blue-700 shadow-md transition-all active:translate-y-px">
              {t.landing.startBuilding}
            </Link>
            <a href="#demo" className="w-full sm:w-auto px-8 py-3.5 bg-white text-gray-700 border border-gray-200 rounded-xl font-medium text-lg hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center group">
              <span>{t.landing.viewDemo}</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="mt-16 bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent z-10 pointer-events-none" />
            <img 
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=2668&ixlib=rb-4.0.3" 
              alt="NetStudio Interface Blur Preview" 
              className="w-full h-[500px] object-cover opacity-80"
              style={{ filter: 'grayscale(0.5) blur(1px) contrast(1.2) brightness(0.9)' }}
            />
             <div className="absolute inset-0 flex items-center justify-center z-10">
               <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-100 flex items-center space-x-3">
                  <Network className="w-6 h-6 text-blue-600" />
                  <span className="font-semibold text-gray-800">{t.landing.visualEditorComing}</span>
               </div>
             </div>
          </div>
        </section>

        {/* Features Split */}
        <section id="features" className="py-24 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.landing.aiCopilotTitle}</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {t.landing.aiCopilotDesc}
                </p>
                <ul className="space-y-3">
                  {[
                    t.landing.feat1,
                    t.landing.feat2,
                    t.landing.feat3
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <div className="space-y-4">
                   <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-3">
                     <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                       <span className="text-gray-500 text-xs">{t.landing.you}</span>
                     </div>
                     <p className="text-sm text-gray-700 mt-1.5">{t.landing.msg1}</p>
                   </div>
                   <div className="bg-blue-50 p-4 rounded-xl shadow-sm border border-blue-100 flex items-start space-x-3">
                     <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-white">
                        <SparklesIcon className="w-4 h-4" />
                     </div>
                     <div className="text-sm text-blue-900 mt-1.5 space-y-2">
                        <p>{t.landing.msg2}</p>
                        <p className="font-mono text-xs opacity-70">{t.landing.msg3}</p>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Simple Footer */}
        <footer className="py-12 bg-gray-900 border-t border-gray-800 text-center">
            <p className="text-gray-400">{t.landing.footer}</p>
        </footer>
      </main>
    </div>
  );
};

const SparklesIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
  </svg>
)
