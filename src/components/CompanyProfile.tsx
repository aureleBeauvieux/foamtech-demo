import { useStore } from '../store/useStore';
import { recentActivities } from '../data/campaigns';

export default function CompanyProfile() {
  const { prospects } = useStore();

  const totalProspects = prospects.length;
  const validated = prospects.filter((p) => p.status === 'validated').length;
  const conversionRate = totalProspects > 0 ? Math.round((validated / totalProspects) * 100) : 0;
  const caRealise = prospects
    .filter((p) => p.status === 'validated')
    .reduce((sum, p) => sum + p.estimatedNeed, 0);
  const caObjectif = 50000;
  const caPercent = Math.min(Math.round((caRealise / caObjectif) * 100), 100);

  const foamProducts = [
    {
      name: 'Mousse Polyether',
      density: '28 kg/m\u00B3 ferme',
      description: 'Mousse a cellules ouvertes, legere et economique. Bonne resilience et ventilation naturelle.',
      usages: ['Emballage et calage de produits', 'Protection au transport', 'Rembourrage standard'],
      color: 'from-blue-500 to-blue-600',
      badgeColor: 'bg-blue-50 text-blue-700',
    },
    {
      name: 'Mousse Polyurethane HR',
      density: '35-37 kg/m\u00B3',
      description: 'Mousse haute resilience, confort superieur et excellente durabilite. La reference pour l\'assise.',
      usages: ['Ameublement et tapisserie', 'Hotellerie et collectivites', 'Sieges automobile'],
      color: 'from-slate-700 to-slate-600',
      badgeColor: 'bg-slate-100 text-slate-700',
    },
    {
      name: 'Mousse Viscoelastique',
      density: '50-85 kg/m\u00B3',
      description: 'Mousse a memoire de forme qui s\'adapte a la morphologie. Pression repartie optimale.',
      usages: ['Medical et anti-escarres', 'Literie premium', 'Confort therapeutique'],
      color: 'from-amber-500 to-amber-600',
      badgeColor: 'bg-amber-50 text-amber-700',
    },
  ];

  const thicknesses = [1, 2, 3, 4, 5, 7, 10, 12, 15];

  return (
    <div className="space-y-6">
      {/* Company header */}
      <div
        className="rounded-2xl p-8 text-white"
        style={{ background: 'linear-gradient(to right, #1e3a5f, #2a4f7f)' }}
      >
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
            <svg className="w-9 h-9" style={{ color: '#f59e0b' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold">FoamTech</h1>
            <p className="text-white/70 mt-1">Specialiste de la decoupe de mousse sur mesure depuis 2018</p>
            <div className="flex flex-wrap gap-4 mt-3 text-sm text-white/80">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Marseille, France
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Fondee en 2018
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                contact@foamtech.fr
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Notre mission</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          FoamTech accompagne les professionnels dans leurs besoins en mousse technique sur mesure.
          De l&apos;emballage industriel a la literie haut de gamme, nous proposons des solutions
          de decoupe adaptees a chaque secteur : hotellerie, ameublement, automobile, medical,
          nautique et BTP. Notre atelier de Marseille est equipe de machines de decoupe CNC
          permettant une precision au millimetre, pour des formes standards comme personnalisees.
        </p>
      </div>

      {/* Product catalog */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Catalogue produits</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {foamProducts.map((product) => (
            <div key={product.name} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${product.color}`} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-slate-800">{product.name}</h3>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${product.badgeColor}`}>
                    {product.density}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mb-3 leading-relaxed">{product.description}</p>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Usages</p>
                  {product.usages.map((usage) => (
                    <p key={usage} className="text-xs text-slate-500 flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-amber-500 shrink-0" />
                      {usage}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800 mb-3">Decoupes disponibles</h2>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Rectangles standards</p>
                <p className="text-xs text-slate-400">Decoupe droite, bords nets</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Formes personnalisees</p>
                <p className="text-xs text-slate-400">Sur gabarit ou plan technique</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Surface maximale :</span> 160 x 200 cm
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800 mb-3">Epaisseurs disponibles</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {thicknesses.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 bg-slate-50 rounded-lg text-sm font-medium text-slate-700 border border-slate-200"
              >
                {t} cm
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            Epaisseurs sur mesure possibles selon le type de mousse et la quantite commandee.
            Contactez-nous pour les specifications techniques detaillees.
          </p>
        </div>
      </div>

      {/* Prospecting stats */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Statistiques de prospection</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <p className="text-2xl font-bold" style={{ color: '#1e3a5f' }}>{totalProspects}</p>
            <p className="text-xs text-slate-500 mt-1">Prospects totaux</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <p className="text-2xl font-bold text-emerald-600">{conversionRate}%</p>
            <p className="text-xs text-slate-500 mt-1">Taux de conversion</p>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <p className="text-2xl font-bold text-amber-500">{caRealise.toLocaleString('fr-FR')} &euro;</p>
            <p className="text-xs text-slate-500 mt-1">CA valide</p>
          </div>
        </div>

        {/* CA progress */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">CA realise vs objectif</span>
            <span className="text-sm text-slate-500">
              {caRealise.toLocaleString('fr-FR')} &euro; / {caObjectif.toLocaleString('fr-FR')} &euro;
            </span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${caPercent}%`,
                background: 'linear-gradient(to right, #f59e0b, #d97706)',
              }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-1">{caPercent}% de l&apos;objectif atteint</p>
        </div>
      </div>

      {/* Activity timeline */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Actions recentes</h2>
        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <div key={activity.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: '#1e3a5f', boxShadow: '0 0 0 3px rgba(30, 58, 95, 0.2)' }}
                />
                {index < recentActivities.length - 1 && (
                  <div className="w-px flex-1 bg-slate-200 mt-1" />
                )}
              </div>
              <div className="pb-4">
                <p className="text-sm text-slate-700">{activity.description}</p>
                <p className="text-xs text-slate-400 mt-0.5">{activity.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
