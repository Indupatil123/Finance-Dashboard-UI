import { cn } from '../lib/utils';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

export default function SummaryCard({ title, amount, type = 'neutral', trend }) {
  const isIncome = type === 'income';
  const isExpense = type === 'expense';

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        <div className={cn(
          "p-2 rounded-lg",
          isIncome ? "bg-emerald-100/50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" :
          isExpense ? "bg-rose-100/50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400" :
          "bg-blue-100/50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
        )}>
          {isIncome ? <ArrowUpRight className="w-5 h-5" /> :
           isExpense ? <ArrowDownRight className="w-5 h-5" /> :
           <DollarSign className="w-5 h-5" />}
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)}
        </h2>
      </div>
      {trend && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          {trend > 0 ? (
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">{trend}%</span>
          ) : (
            <span className="text-rose-600 dark:text-rose-400 font-medium">{Math.abs(trend)}%</span>
          )}
          {" "}from last month
        </p>
      )}
    </div>
  );
}
