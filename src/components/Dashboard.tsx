import { useStore } from '../store/useStore';
import { SECTORS, SECTOR_LABELS } from '../types';
import { recentActivities } from '../data/campaigns';

export default function Dashboard() {
  const { prospects, setPage } = useStore();

  const totalProspects = prospects.length;
  const validated = prospects.filter((p) => p.status === 'validated').length;
  const pending = prospects.filter((p) => p.status === 'new').length;
  const caPotentiel = prospects
    .filter((p) => p.status !== 'rejected')
    .reduce((sum, p) => sum + p.estimatedNeed, 0);

  const prospectsBySector = SECTORS.map((sector) => ({
    sector,
    label: SECTOR_LABELS[sector],
    count: prospects.filter((p) => p.sector === sector).length,
  }));

  const maxCount = Math.max(...prospectsBySector.map((s) => s.count));

  const statCards = [
    {
      label: 'Prospects totaux',
      value: totalProspects.toString(),
      bgColor: 'bg-blue-500',
      icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    },
    {
      label: 'Valides',
      value: validated.toString(),
      bgColor: 'bg-emerald-500',
      icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    {
      label: 'En attente',
      value: pending.toString(),
      bgColor: 'bg-amber-500',
      icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    {
      label: 'CA potentiel',
      value: caPotentiel.toLocaleString('fr-FR') + ' \u20AC',
      bgColor: 'bg-slate-700',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    },
  ];

  const activityTypeIcons: Record<string, string> = {
    validation: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    campaign: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    prospect: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z',
    info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  };

  const activityTypeColors: Record<string, { text: string; bg: string }> = {
    validation: { text: 'text-emerald-600', bg: 'bg-emerald-50' },
    campaign: { text: 'text-blue-600', bg: 'bg-blue-50' },
    prospect: { text: 'text-amber-600', bg: 'bg-amber-50' },
    info: { text: 'text-slate-500', bg: 'bg-slate-100' },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>
          FoamTech &mdash; Tableau de bord
        </h1>
        <p className="text-slate-500 mt-1">
          Vue d&apos;ensemble de votre activite de prospection
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">{card.label}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{card.value}</p>
              </div>
              <div className={`${card.bgColor} p-2.5 rounded-lg`}>
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={card.icon} />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Bar Chart */}
        <div className="lg:col-span-3 bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">
            Prospects par secteur
          </h2>
          <div className="space-y-3">
            {prospectsBySector.map((item) => {
              const percentage = maxCount > 0 ? (item.count / maxCount) * 100 : 0;
              const barWidth = item.count > 0 ? Math.max(percentage, 8) : 0;
              return (
                <div key={item.sector} className="flex items-center gap-3">
                  <span className="text-xs text-slate-500 w-40 truncate text-right shrink-0">
                    {item.label}
                  </span>
                  <div className="flex-1 bg-slate-100 rounded h-8 overflow-hidden">
                    {item.count > 0 && (
                      <div
                        className="h-full rounded flex items-center justify-end pr-2 transition-all duration-500"
                        style={{
                          width: `${barWidth}%`,
                          backgroundColor: '#1e3a5f',
                        }}
                      >
                        <span className="text-xs font-bold text-white">{item.count}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">
            Activite recente
          </h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const colors = activityTypeColors[activity.type];
              return (
                <div key={activity.id} className="flex gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${colors.bg} ${colors.text}`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={activityTypeIcons[activity.type]} />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-700 leading-tight">{activity.description}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{activity.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setPage('prospects')}
          style={{ backgroundColor: '#1e3a5f' }}
          className="px-5 py-2.5 text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer"
        >
          Voir prospects
        </button>
        <button
          onClick={() => setPage('campaigns')}
          style={{ backgroundColor: '#f59e0b' }}
          className="px-5 py-2.5 text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer"
        >
          Nouvelle campagne
        </button>
      </div>
    </div>
  );
}
