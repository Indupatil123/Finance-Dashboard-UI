import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialTransactions = [
  { id: '1', date: '2024-05-01', amount: 3200, category: 'Salary', type: 'income', title: 'Monthly Salary' },
  { id: '2', date: '2024-05-02', amount: 1500, category: 'Rent', type: 'expense', title: 'Apartment Rent' },
  { id: '3', date: '2024-05-05', amount: 120, category: 'Groceries', type: 'expense', title: 'Whole Foods' },
  { id: '4', date: '2024-05-08', amount: 60, category: 'Entertainment', type: 'expense', title: 'Netflix & Spotify' },
  { id: '5', date: '2024-05-10', amount: 200, category: 'Freelance', type: 'income', title: 'Web Design Project' },
  { id: '6', date: '2024-05-12', amount: 80, category: 'Transport', type: 'expense', title: 'Gas Station' },
  { id: '7', date: '2024-05-14', amount: 250, category: 'Shopping', type: 'expense', title: 'Clothes' },
  { id: '8', date: '2024-05-18', amount: 90, category: 'Groceries', type: 'expense', title: "Trader Joe's" },
];

export const useStore = create(
  persist(
    (set) => ({
      transactions: initialTransactions,
      role: 'Admin', // 'Viewer' or 'Admin'
      darkMode: false,
      searchQuery: '',
      filterCategory: 'All',
      filterType: 'All',
      
      addTransaction: (tx) => set((state) => ({ transactions: [tx, ...state.transactions] })),
      setRole: (role) => set({ role }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setFilterCategory: (category) => set({ filterCategory: category }),
      setFilterType: (type) => set({ filterType: type }),
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
