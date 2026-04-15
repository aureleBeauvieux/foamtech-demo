import type { Campaign, ActivityEntry } from '../types';

export const pastCampaigns: Campaign[] = [
  {
    id: 1,
    name: 'Lancement offre printemps 2026',
    date: '2026-03-15',
    recipientCount: 12,
    openRate: 67,
    responseRate: 25,
    status: 'sent',
  },
  {
    id: 2,
    name: 'Presentation gamme viscoelastique',
    date: '2026-02-20',
    recipientCount: 8,
    openRate: 75,
    responseRate: 38,
    status: 'sent',
  },
  {
    id: 3,
    name: 'Relance prospects T1 2026',
    date: '2026-01-10',
    recipientCount: 15,
    openRate: 53,
    responseRate: 13,
    status: 'sent',
  },
];

export const recentActivities: ActivityEntry[] = [
  {
    id: 1,
    date: '2026-04-15',
    description: 'Prospect "Hotel Le Meridien Marseille" valide',
    type: 'validation',
  },
  {
    id: 2,
    date: '2026-04-14',
    description: 'Campagne "Offre printemps" envoyee a 12 destinataires',
    type: 'campaign',
  },
  {
    id: 3,
    date: '2026-04-13',
    description: 'Nouveau prospect ajoute : AcoustiSud SARL (Avignon)',
    type: 'prospect',
  },
  {
    id: 4,
    date: '2026-04-12',
    description: 'Prospect "Clinique Saint-Roch" rejete — contrat exclusif',
    type: 'validation',
  },
  {
    id: 5,
    date: '2026-04-11',
    description: '3 nouveaux prospects importes depuis la recherche Google Maps',
    type: 'info',
  },
];
