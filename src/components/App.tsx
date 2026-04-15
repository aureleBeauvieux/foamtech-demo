import { useStore } from '../store/useStore';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import ProspectList from './ProspectList';
import Campaigns from './Campaigns';
import CompanyProfile from './CompanyProfile';

function PageContent() {
  const { currentPage } = useStore();
  switch (currentPage) {
    case 'dashboard': return <Dashboard />;
    case 'prospects': return <ProspectList />;
    case 'campaigns': return <Campaigns />;
    case 'profile': return <CompanyProfile />;
    default: return <Dashboard />;
  }
}

export default function App() {
  const { toast, setSidebarOpen } = useStore();

  return (
    <div className="flex h-full">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-auto">
        {/* Mobile header */}
        <div className="lg:hidden sticky top-0 z-30 flex items-center gap-3 bg-white border-b border-slate-200 px-4 py-3">
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
            <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="font-bold text-slate-800 text-sm">FoamTech</span>
        </div>
        <main className="flex-1 p-6 lg:p-8">
          <PageContent />
        </main>
      </div>
      {toast.visible && (
        <div className="fade-in fixed bottom-6 right-6 z-50 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-medium text-white shadow-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {toast.message}
        </div>
      )}
    </div>
  );
}
