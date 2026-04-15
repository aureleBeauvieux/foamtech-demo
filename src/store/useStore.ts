import { create } from 'zustand';
import type { Page, Prospect, ProspectStatus, Sector } from '../types';
import { prospects as initialProspects } from '../data/prospects';

interface ToastState {
  message: string;
  visible: boolean;
}

interface AppStore {
  // Navigation
  currentPage: Page;
  setPage: (page: Page) => void;

  // Prospects
  prospects: Prospect[];
  updateProspectStatus: (id: number, status: ProspectStatus) => void;

  // Filters
  sectorFilter: Sector | 'all';
  statusFilter: ProspectStatus | 'all';
  searchQuery: string;
  setSectorFilter: (sector: Sector | 'all') => void;
  setStatusFilter: (status: ProspectStatus | 'all') => void;
  setSearchQuery: (query: string) => void;

  // Prospect detail modal
  selectedProspect: Prospect | null;
  setSelectedProspect: (prospect: Prospect | null) => void;

  // Campaign
  selectedProspectIds: number[];
  toggleProspectSelection: (id: number) => void;
  selectAllValidated: () => void;
  deselectAll: () => void;
  showEmailModal: boolean;
  setShowEmailModal: (show: boolean) => void;

  // Toast
  toast: ToastState;
  showToast: (message: string) => void;

  // Sidebar
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useStore = create<AppStore>((set, get) => ({
  // Navigation
  currentPage: 'dashboard',
  setPage: (page) => set({ currentPage: page, sidebarOpen: false }),

  // Prospects
  prospects: initialProspects,
  updateProspectStatus: (id, status) =>
    set((state) => ({
      prospects: state.prospects.map((p) =>
        p.id === id ? { ...p, status } : p
      ),
    })),

  // Filters
  sectorFilter: 'all',
  statusFilter: 'all',
  searchQuery: '',
  setSectorFilter: (sector) => set({ sectorFilter: sector }),
  setStatusFilter: (status) => set({ statusFilter: status }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  // Prospect detail
  selectedProspect: null,
  setSelectedProspect: (prospect) => set({ selectedProspect: prospect }),

  // Campaign
  selectedProspectIds: [],
  toggleProspectSelection: (id) =>
    set((state) => ({
      selectedProspectIds: state.selectedProspectIds.includes(id)
        ? state.selectedProspectIds.filter((pid) => pid !== id)
        : [...state.selectedProspectIds, id],
    })),
  selectAllValidated: () => {
    const validatedIds = get()
      .prospects.filter((p) => p.status === 'validated')
      .map((p) => p.id);
    set({ selectedProspectIds: validatedIds });
  },
  deselectAll: () => set({ selectedProspectIds: [] }),
  showEmailModal: false,
  setShowEmailModal: (show) => set({ showEmailModal: show }),

  // Toast
  toast: { message: '', visible: false },
  showToast: (message) => {
    set({ toast: { message, visible: true } });
    setTimeout(() => set({ toast: { message: '', visible: false } }), 4000);
  },

  // Sidebar
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
