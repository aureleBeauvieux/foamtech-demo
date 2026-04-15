import { useStore } from '../store/useStore';
import { pastCampaigns } from '../data/campaigns';
import EmailModal from './EmailModal';

export default function Campaigns() {
  const {
    prospects,
    selectedProspectIds,
    toggleProspectSelection,
    selectAllValidated,
    deselectAll,
    setShowEmailModal,
    showEmailModal,
  } = useStore();

  const validatedProspects = prospects.filter((p) => p.status === 'validated');
  const allSelected = validatedProspects.length > 0 && validatedProspects.every((p) => selectedProspectIds.includes(p.id));

  const handleSelectAll = () => {
    if (allSelected) {
      deselectAll();
    } else {
      selectAllValidated();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>Campagnes</h1>
        <p className="text-slate-500 mt-1">
          Envoyez des emails aux prospects valides
        </p>
      </div>

      {/* Validated prospects selection */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Prospects valides ({validatedProspects.length})
          </h2>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={handleSelectAll}
                className="w-4 h-4 rounded border-slate-300 cursor-pointer accent-slate-700"
              />
              Tout selectionner
            </label>
            <button
              onClick={() => setShowEmailModal(true)}
              disabled={selectedProspectIds.length === 0}
              className={`
                px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors cursor-pointer
                ${
                  selectedProspectIds.length > 0
                    ? 'text-white hover:opacity-90'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }
              `}
              style={selectedProspectIds.length > 0 ? { backgroundColor: '#f59e0b' } : undefined}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Envoyer une campagne ({selectedProspectIds.length})
            </button>
          </div>
        </div>

        {validatedProspects.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {validatedProspects.map((prospect) => (
              <label
                key={prospect.id}
                className="flex items-center gap-4 py-3 cursor-pointer hover:bg-slate-50 px-2 -mx-2 rounded-lg transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedProspectIds.includes(prospect.id)}
                  onChange={() => toggleProspectSelection(prospect.id)}
                  className="w-4 h-4 rounded border-slate-300 shrink-0 cursor-pointer accent-slate-700"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{prospect.name}</p>
                  <p className="text-xs text-slate-500">{prospect.contactName} &mdash; {prospect.email}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold" style={{ color: '#1e3a5f' }}>
                    {prospect.estimatedNeed.toLocaleString('fr-FR')} &euro;
                  </p>
                  <p className="text-xs text-slate-400">{prospect.city}</p>
                </div>
              </label>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-slate-500 text-sm">Aucun prospect valide pour le moment</p>
            <p className="text-slate-400 text-xs mt-1">Validez des prospects depuis la page Prospects</p>
          </div>
        )}
      </div>

      {/* Campaign history */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          Historique des campagnes
        </h2>
        <div className="space-y-3">
          {pastCampaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 rounded-lg"
            >
              <div>
                <p className="text-sm font-medium text-slate-800">{campaign.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {new Date(campaign.date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <StatPill label="Envoyes" value={campaign.recipientCount.toString()} color="bg-blue-50 text-blue-700" />
                <StatPill label="Ouverture" value={`${campaign.openRate}%`} color="bg-emerald-50 text-emerald-700" />
                <StatPill label="Reponse" value={`${campaign.responseRate}%`} color="bg-amber-50 text-amber-700" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Email modal */}
      {showEmailModal && <EmailModal />}
    </div>
  );
}

function StatPill({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="text-center">
      <p className={`text-xs font-bold ${color} px-2 py-0.5 rounded-full`}>{value}</p>
      <p className="text-[10px] text-slate-400 mt-0.5">{label}</p>
    </div>
  );
}
