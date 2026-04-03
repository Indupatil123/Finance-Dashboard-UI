import { useEffect, useState, useMemo } from 'react';
import { useStore } from './store/useStore';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import DashboardCharts from './components/DashboardCharts';
import TransactionFilters from './components/TransactionFilters';
import TransactionTable from './components/TransactionTable';
import AddTransactionModal from './components/AddTransactionModal';
import InsightsPanel from './components/InsightsPanel';
import { Plus } from 'lucide-react';

function App() {
  const { darkMode, transactions, role } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Apply dark mode class to root html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const summary = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    return {
      balance: income - expense,
      income,
      expense
    };
  }, [transactions]);

  return (
    <div className="min-h-screen relative font-sans">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back. Here's what's happening with your finances.</p>
          </div>
          {role === 'Admin' && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              Add Transaction
            </button>
          )}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard title="Total Balance" amount={summary.balance} type="neutral" trend={2.5} />
          <SummaryCard title="Total Income" amount={summary.income} type="income" trend={12.5} />
          <SummaryCard title="Total Expenses" amount={summary.expense} type="expense" trend={-4.2} />
        </div>

        {/* Charts & Insights */}
        <DashboardCharts />
        <InsightsPanel />

        {/* Transactions Section */}
        <div className="mt-12">
          <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Recent Transactions</h2>
          </div>
          <TransactionFilters />
          <TransactionTable />
        </div>
      </main>

      {/* Add Transaction Modal */}
      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default App;
