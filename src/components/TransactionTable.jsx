import { useStore } from '../store/useStore';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

export default function TransactionTable() {
  const { transactions, searchQuery, filterCategory, filterType } = useStore();
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const filteredData = useMemo(() => {
    return transactions.filter(t => {
      const matchSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = filterCategory === 'All' || t.category === filterCategory;
      const matchType = filterType === 'All' || t.type === filterType;
      return matchSearch && matchCategory && matchType;
    }).sort((a, b) => {
      if (sortConfig.key === 'amount') {
        return sortConfig.direction === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
      if (sortConfig.key === 'date') {
         return sortConfig.direction === 'asc' 
           ? new Date(a.date).getTime() - new Date(b.date).getTime()
           : new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return 0;
    });
  }, [transactions, searchQuery, filterCategory, filterType, sortConfig]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) return null;
    return sortConfig.direction === 'asc' ? <ArrowUp className="w-3 h-3 ml-1 inline" /> : <ArrowDown className="w-3 h-3 ml-1 inline" />;
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm font-medium border-b border-slate-200 dark:border-slate-700/50">
              <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onClick={() => handleSort('date')}>
                Date <SortIcon columnKey="date" />
              </th>
              <th className="p-4">Transaction Details</th>
              <th className="p-4">Category</th>
              <th className="p-4 text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onClick={() => handleSort('amount')}>
                Amount <SortIcon columnKey="amount" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-sm">
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-slate-500 dark:text-slate-400">
                  No transactions found matching your filters.
                </td>
              </tr>
            ) : null}
            {filteredData.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors">
                <td className="p-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {formatDate(tx.date)}
                </td>
                <td className="p-4 font-medium text-slate-900 dark:text-white">
                  {tx.title}
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                    {tx.category}
                  </span>
                </td>
                <td className={cn(
                  "p-4 text-right font-medium whitespace-nowrap",
                  tx.type === 'income' ? "text-emerald-600 dark:text-emerald-400" : "text-slate-900 dark:text-white"
                )}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
