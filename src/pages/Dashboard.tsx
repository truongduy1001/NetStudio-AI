import React from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, Plus, Search, MoreVertical, LayoutGrid, Clock, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store';
import { useTranslation } from '../hooks/useTranslation';

const PROJECTS = [
  { id: '1', name: 'HQ Network Design', updated: '2 hours ago', members: 3, status: 'Draft' },
  { id: '2', name: 'Data Center Migration', updated: '1 day ago', members: 5, status: 'Active' },
  { id: '3', name: 'Branch Office Wireless', updated: '3 days ago', members: 2, status: 'Completed' },
];

export const DashboardPage = () => {
  const { setCurrentProject, language, setLanguage } = useAppStore();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Navigation */}
      <header className="h-[56px] bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10 relative">
        <div className="flex items-center space-x-3">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-900"><path d="M2 20h20M5 20v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M3 7l9-4 9 4v10l-9 4-9-4V7z"/></svg>
          <span className="font-bold text-gray-900 text-[18px]">NetStudio<span className="text-blue-600">AI</span></span>
          <div className="h-4 w-px bg-gray-300 mx-2" />
          <span className="text-sm font-medium text-gray-600">{t.dashboard.workspace}</span>
        </div>
        
        <div className="flex items-center space-x-6">
          <nav className="flex space-x-1 text-sm font-medium text-gray-500">
            <a href="#" className="px-3 py-1.5 rounded-md bg-gray-100 text-gray-900">{t.nav.projects}</a>
            <a href="#" className="px-3 py-1.5 rounded-md hover:text-gray-900 transition-colors">{t.nav.team}</a>
            <a href="#" className="px-3 py-1.5 rounded-md hover:text-gray-900 transition-colors">{t.nav.settings}</a>
          </nav>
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
          <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 font-semibold text-sm">
            JD
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t.dashboard.projects}</h1>
            <p className="text-sm text-gray-500 mt-1">{t.dashboard.manageNetworks}</p>
          </div>
          <Link 
            to="/editor"
            onClick={() => {
              setCurrentProject({ id: 'new', name: t.editor.untitledTopology, updatedAt: new Date().toISOString() });
              useAppStore.getState().setNodes([]);
              useAppStore.getState().setEdges([]);
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow-sm active:shadow-none active:translate-y-px transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>{t.dashboard.newProject}</span>
          </Link>
        </div>

        {/* Filters and Search */}
        <div className="flex items-center justify-between mb-6">
          <div className="relative w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder={t.dashboard.searchProjects}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex bg-white rounded-lg border border-gray-200 p-1 shadow-sm">
            <button className="p-1.5 bg-gray-100 text-gray-700 rounded-md">
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-gray-400 hover:text-gray-700 rounded-md">
              <FolderKanban className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <Link 
              to="/editor" 
              key={project.id}
              onClick={() => {
                setCurrentProject({ id: project.id, name: project.name, updatedAt: new Date().toISOString() });
                // Load mock data
                useAppStore.getState().setNodes([
                  { id: 'cloud-1', type: 'customDevice', position: { x: 400, y: 100 }, data: { name: 'Internet', type: 'cloud', ipAddress: '8.8.8.8' } },
                  { id: 'router-1', type: 'customDevice', position: { x: 400, y: 250 }, data: { name: 'Core Router', type: 'router', hostname: 'RTR-CORE-01', ipAddress: '10.0.0.1', subnetMask: '255.255.255.0' } },
                  { id: 'switch-1', type: 'customDevice', position: { x: 400, y: 400 }, data: { name: 'Main Switch', type: 'switch', hostname: 'SW-MAIN-01', vlan: '10,20,30' } }
                ]);
                useAppStore.getState().setEdges([
                  { id: 'e-cloud-router', source: 'cloud-1', target: 'router-1', type: 'customEdge', data: { type: 'fiber', status: 'up' } },
                  { id: 'e-router-switch', source: 'router-1', target: 'switch-1', type: 'customEdge', data: { type: 'ethernet', status: 'up' } }
                ]);
              }}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-blue-600 hover:shadow-md transition-all flex flex-col"
            >
              <div className="h-32 bg-gray-50 border-b border-gray-100 p-4 relative overflow-hidden group-hover:bg-blue-50 transition-colors flex items-center justify-center">
                {/* Mock abstract representation of a topology */}
                <svg width="100" height="60" viewBox="0 0 100 60" fill="none" className="opacity-40 group-hover:opacity-100 transition-opacity">
                  <path d="M20 30L50 10L80 30L50 50L20 30Z" stroke="#2563eb" strokeWidth="2" strokeLinejoin="round"/>
                  <circle cx="20" cy="30" r="4" fill="#2563eb" />
                  <circle cx="50" cy="10" r="4" fill="#2563eb" />
                  <circle cx="80" cy="30" r="4" fill="#2563eb" />
                  <circle cx="50" cy="50" r="4" fill="#2563eb" />
                  <line x1="50" y1="10" x2="50" y2="50" stroke="#2563eb" strokeWidth="2" strokeOpacity="0.5" />
                </svg>
                <div className="absolute top-3 right-3">
                  <span className={cn(
                    "px-2 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-md bg-white border",
                    project.status === 'Active' ? "text-emerald-600 border-emerald-200" :
                    project.status === 'Completed' ? "text-gray-500 border-gray-200" :
                    "text-amber-600 border-amber-200"
                  )}>
                    {project.status === 'Active' ? t.dashboard.statusActive : project.status === 'Completed' ? t.dashboard.statusCompleted : t.dashboard.statusDraft}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{project.name}</h3>
                  <button className="text-gray-400 hover:text-gray-700" onClick={(e) => e.preventDefault()}>
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-auto pt-4 flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-1 hover:text-gray-700 transition-colors">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{project.updated}</span>
                  </div>
                  <div className="flex items-center space-x-1 hover:text-gray-700 transition-colors">
                    <Users className="w-3.5 h-3.5" />
                    <span>{project.members} {t.dashboard.active}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};
