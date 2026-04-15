import type { Prospect } from '../types';
import { SECTOR_LABELS, SECTOR_ICONS } from '../types';
import { useStore } from '../store/useStore';

interface Props {
  prospect: Prospect;
}

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  new: { label: 'Nouveau', bg: 'bg-blue-50', text: 'text-blue-700' },
  validated: { label: 'Valide', bg: 'bg-green-50', text: 'text-green-700' },
  rejected: { label: 'Rejete', bg: 'bg-red-50', text: 'text-red-700' },
};

export default function ProspectCard({ prospect }: Props) {
  const { updateProspectStatus, setSelectedProspect } = useStore();
  const status = statusConfig[prospect.status];

  return (
    <div
      className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-200 cursor-pointer group"
      onClick={() => setSelectedProspect(prospect)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-lg">{SECTOR_ICONS[prospect.sector]}</span>
          <h3 className="font-semibold text-slate-800 text-sm truncate">
            {prospect.name}
          </h3>
        </div>
        <span className={`${status.bg} ${status.text} text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap`}>
          {status.label}
        </span>
      </div>

      {/* Info */}
      <div className="space-y-1.5 mb-4">
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
          </svg>
          {SECTOR_LABELS[prospect.sector]}
        </p>
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {prospect.city}
        </p>
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          {prospect.contactName}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <span className="text-sm font-semibold" style={{ color: '#1e3a5f' }}>
          {prospect.estimatedNeed.toLocaleString('fr-FR')} &euro;
        </span>
        <div className="flex gap-1.5" onClick={(e) => e.stopPropagation()}>
          {prospect.status === 'new' && (
            <>
              <button
                onClick={() => updateProspectStatus(prospect.id, 'validated')}
                className="p-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors cursor-pointer"
                title="Valider"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </button>
              <button
                onClick={() => updateProspectStatus(prospect.id, 'rejected')}
                className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors cursor-pointer"
                title="Rejeter"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </>
          )}
          {prospect.status === 'validated' && (
            <button
              onClick={() => updateProspectStatus(prospect.id, 'new')}
              className="p-1.5 rounded-lg bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Remettre en attente"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            </button>
          )}
          {prospect.status === 'rejected' && (
            <button
              onClick={() => updateProspectStatus(prospect.id, 'new')}
              className="p-1.5 rounded-lg bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Remettre en attente"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
