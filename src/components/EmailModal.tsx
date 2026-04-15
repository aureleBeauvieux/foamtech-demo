import { useStore } from '../store/useStore';

export default function EmailModal() {
  const { showEmailModal, setShowEmailModal, selectedProspectIds, prospects, showToast, deselectAll } = useStore();

  if (!showEmailModal) return null;

  const selectedProspects = prospects.filter((p) => selectedProspectIds.includes(p.id));

  const subject = 'FoamTech — Decouvrez nos solutions de mousse sur mesure';

  const body = `Bonjour,

Nous sommes FoamTech, specialiste de la decoupe de mousse sur mesure depuis 2018, base a Marseille.

Nous proposons une gamme complete de mousses techniques adaptees a votre secteur d'activite :

- Mousse Polyether (28 kg/m3) : ideale pour l'emballage et le calage de produits
- Mousse Polyurethane (35-37 kg/m3) : parfaite pour l'ameublement, l'hotellerie et l'automobile
- Mousse Viscoelastique : la reference pour le medical et la literie premium

Nos atouts :
- Decoupe sur mesure jusqu'a 160x200 cm
- Epaisseurs de 1 a 15 cm
- Formes standards et personnalisees (gabarits)
- Livraison dans toute la region PACA

Offre speciale : -15% sur votre premiere commande avec le code FOAMTECH15

N'hesitez pas a nous contacter pour un devis gratuit et personnalise.

Cordialement,
L'equipe FoamTech
04 91 00 00 00 | contact@foamtech.fr | www.foamtech.fr`;

  const handleSend = () => {
    setShowEmailModal(false);
    deselectAll();
    showToast(`${selectedProspects.length} email${selectedProspects.length > 1 ? 's' : ''} envoye${selectedProspects.length > 1 ? 's' : ''} avec succes !`);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
      onClick={() => setShowEmailModal(false)}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Envoyer une campagne</h2>
          <button
            onClick={() => setShowEmailModal(false)}
            className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Recipients */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Destinataires ({selectedProspects.length})
            </label>
            <div className="flex flex-wrap gap-1.5">
              {selectedProspects.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-xs rounded-full font-medium"
                  style={{ color: '#1e3a5f' }}
                >
                  {p.name}
                </span>
              ))}
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Objet</label>
            <input
              type="text"
              defaultValue={subject}
              className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              readOnly
            />
          </div>

          {/* Body preview */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Apercu du message</label>
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <pre className="text-sm text-slate-600 whitespace-pre-wrap font-sans leading-relaxed">
                {body}
              </pre>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setShowEmailModal(false)}
              className="flex-1 py-2.5 bg-slate-100 text-slate-600 rounded-lg font-medium text-sm hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Annuler
            </button>
            <button
              onClick={handleSend}
              style={{ backgroundColor: '#f59e0b' }}
              className="flex-1 py-2.5 text-white rounded-lg font-medium text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              Envoyer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
