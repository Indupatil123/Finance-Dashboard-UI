import { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../lib/utils';
import { TrendingUp, AlertCircle, Calendar } from 'lucide-react';

export default function InsightsPanel() {
  const { transactions } = useStore();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    // Total expenses
    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

    // Highest category
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    
    let highestCategory = { name: 'None', amount: 0 };
    for (const [name, amount] of Object.entries(categoryTotals)) {
      if (amount > highestCategory.amount) {
        highestCategory = { name, amount };
      }
    }

    return { totalExpense, highestCategory };
  }, [transactions]);

  return (
    <div className="bg-slate-900 text-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-800 dark:border-slate-700/50 mt-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-blend-soft-light relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 z-0"></div>

      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 relative z-10">
        <TrendingUp className="w-5 h-5 text-brand-400" /> AI Insights
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
        <div className="bg-white/10 dark:bg-slate-700/50 backdrop-blur-md rounded-xl p-4 border border-white/5">
          <div className="flex items-center gap-2 text-slate-300 mb-2">
            <AlertCircle className="w-4 h-4 text-rose-400" /> 
            <span className="text-sm">Top Expense Category</span>
          </div>
          <p className="text-2xl font-bold">{insights.highestCategory.name}</p>
          <p className="text-sm text-slate-400 mt-1">{formatCurrency(insights.highestCategory.amount)} spent</p>
        </div>

        <div className="bg-white/10 dark:bg-slate-700/50 backdrop-blur-md rounded-xl p-4 border border-white/5">
          <div className="flex items-center gap-2 text-slate-300 mb-2">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span className="text-sm">Total Record Expenses</span>
          </div>
          <p className="text-2xl font-bold">{formatCurrency(insights.totalExpense)}</p>
          <p className="text-sm text-slate-400 mt-1">Across all time</p>
        </div>
      </div>
    </div>
  );
}
