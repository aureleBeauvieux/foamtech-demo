import { SECTOR_LABELS, SECTOR_ICONS } from '../types';
import { useStore } from '../store/useStore';

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  new: { label: 'Nouveau', bg: 'bg-blue-50', text: 'text-blue-700' },
  validated: { label: 'Valide', bg: 'bg-green-50', text: 'text-green-700' },
  rejected: { label: 'Rejete', bg: 'bg-red-50', text: 'text-red-700' },
};

export default function ProspectDetail() {
  const { selectedProspect, setSelectedProspect, updateProspectStatus } = useStore();

  if (!selectedProspect) return null;

  const prospect = selectedProspect;
  const status = statusConfig[prospect.status];

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
      onClick={() => setSelectedProspect(null)}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{SECTOR_ICONS[prospect.sector]}</span>
              <div>
                <h2 className="text-lg font-bold text-slate-800">{prospect.name}</h2>
                <p className="text-sm text-slate-500">{SECTOR_LABELS[prospect.sector]}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedProspect(null)}
              className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Status + Estimated need */}
          <div className="flex items-center justify-between">
            <span className={`${status.bg} ${status.text} text-sm font-medium px-3 py-1 rounded-full`}>
              {status.label}
            </span>
            <span className="text-lg font-bold" style={{ color: '#1e3a5f' }}>
              {prospect.estimatedNeed.toLocaleString('fr-FR')} &euro;
            </span>
          </div>

          {/* Contact info */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Contact</h3>
            <div className="grid grid-cols-1 gap-2.5">
              <InfoRow
                icon="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                label={prospect.contactName}
              />
              <InfoRow
                icon="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                label={prospect.email}
              />
              <InfoRow
                icon="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                label={prospect.phone}
              />
              <InfoRow
                icon="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                label={prospect.website}
              />
              <InfoRow
                icon="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                label={prospect.city}
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-2">Notes</h3>
            <p className="text-sm text-slate-600 bg-slate-50 rounded-lg p-3 leading-relaxed">
              {prospect.notes}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            {prospect.status === 'new' && (
              <>
                <button
                  onClick={() => {
                    updateProspectStatus(prospect.id, 'validated');
                    setSelectedProspect(null);
                  }}
                  className="flex-1 py-2.5 bg-emerald-500 text-white rounded-lg font-medium text-sm hover:bg-emerald-600 transition-colors cursor-pointer"
                >
                  Valider
                </button>
                <button
                  onClick={() => {
                    updateProspectStatus(prospect.id, 'rejected');
                    setSelectedProspect(null);
                  }}
                  className="flex-1 py-2.5 bg-red-500 text-white rounded-lg font-medium text-sm hover:bg-red-600 transition-colors cursor-pointer"
                >
                  Rejeter
                </button>
              </>
            )}
            {prospect.status !== 'new' && (
              <button
                onClick={() => {
                  updateProspectStatus(prospect.id, 'new');
                  setSelectedProspect(null);
                }}
                className="flex-1 py-2.5 bg-slate-200 text-slate-700 rounded-lg font-medium text-sm hover:bg-slate-300 transition-colors cursor-pointer"
              >
                Remettre en attente
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
      </svg>
      <span className="text-sm text-slate-600">{label}</span>
    </div>
  );
}
