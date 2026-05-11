import { create } from 'zustand';
import { User, Livestock, Offer, Transaction, Wallet, Notification } from '../types';
import { mockHerder, mockBuyer, mockLivestock, mockOffers, mockTransactions, mockWallet, mockNotifications } from '../data/mockData';

interface AppState {
  currentUser: User | null;
  currentRole: 'herder' | 'buyer' | 'admin';
  livestock: Livestock[];
  offers: Offer[];
  transactions: Transaction[];
  wallet: Wallet | null;
  notifications: Notification[];
  unreadCount: number;
  
  setCurrentUser: (user: User | null) => void;
  setCurrentRole: (role: 'herder' | 'buyer' | 'admin') => void;
  addLivestock: (item: Livestock) => void;
  updateLivestock: (id: string, updates: Partial<Livestock>) => void;
  deleteLivestock: (id: string) => void;
  updateOfferStatus: (id: string, status: Offer['status']) => void;
  addOffer: (offer: Offer) => void;
  updateTransactionStatus: (id: string, status: Transaction['status']) => void;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  loginAsHerder: () => void;
  loginAsBuyer: () => void;
  loginAsAdmin: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  currentUser: null,
  currentRole: 'herder',
  livestock: mockLivestock,
  offers: mockOffers,
  transactions: mockTransactions,
  wallet: mockWallet,
  notifications: mockNotifications,
  unreadCount: mockNotifications.filter(n => !n.isRead).length,

  setCurrentUser: (user) => set({ currentUser: user }),
  
  setCurrentRole: (role) => {
    if (role === 'herder') {
      set({ currentRole: role, currentUser: mockHerder, wallet: mockWallet });
    } else if (role === 'buyer') {
      set({ currentRole: role, currentUser: mockBuyer });
    } else {
      set({ currentRole: role, currentUser: null });
    }
  },

  addLivestock: (item) => set((state) => ({
    livestock: [item, ...state.livestock]
  })),

  updateLivestock: (id, updates) => set((state) => ({
    livestock: state.livestock.map(item =>
      item.id === id ? { ...item, ...updates } : item
    )
  })),

  deleteLivestock: (id) => set((state) => ({
    livestock: state.livestock.filter(item => item.id !== id)
  })),

  updateOfferStatus: (id, status) => set((state) => ({
    offers: state.offers.map(offer =>
      offer.id === id ? { ...offer, status, respondedAt: new Date().toISOString() } : offer
    )
  })),

  addOffer: (offer) => set((state) => ({
    offers: [offer, ...state.offers]
  })),

  updateTransactionStatus: (id, status) => set((state) => ({
    transactions: state.transactions.map(t =>
      t.id === id ? { ...t, status } : t
    )
  })),

  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications],
    unreadCount: state.unreadCount + (notification.isRead ? 0 : 1)
  })),

  markAsRead: (id) => set((state) => {
    const notification = state.notifications.find(n => n.id === id);
    if (notification && !notification.isRead) {
      return {
        notifications: state.notifications.map(n =>
          n.id === id ? { ...n, isRead: true } : n
        ),
        unreadCount: state.unreadCount - 1
      };
    }
    return state;
  }),

  loginAsHerder: () => set({
    currentRole: 'herder',
    currentUser: mockHerder,
    wallet: mockWallet
  }),

  loginAsBuyer: () => set({
    currentRole: 'buyer',
    currentUser: mockBuyer
  }),

  loginAsAdmin: () => set({
    currentRole: 'admin',
    currentUser: null
  }),
}));
