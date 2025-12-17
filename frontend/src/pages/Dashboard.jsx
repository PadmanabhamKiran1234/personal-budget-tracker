import React, { useEffect, useState } from 'react';
import api from '../api/apiClient';
import D3ExpenseChart from '../components/D3ExpenseChart';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuth } from '../utils/auth';

export default function Dashboard(){
  const [summary, setSummary] = useState(null);

  const navigate = useNavigate();
  const logout = () => {
  clearAuth();
  navigate('/login');
};
  useEffect(() => {
    (async () => {
      const { data } = await api.get('/transactions/summary');
      setSummary(data);
    })();
  }, []);

  return (
    <div className="p-6">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <nav>
          <Link className="mr-4" to="/transactions">Transactions</Link>
          <Link className='mr-4' to="/budget">Budget</Link>
          <button
      onClick={logout}
      className="bg-red-500 text-white px-2 py-1 rounded"
    >
      Logout
    </button>
        </nav>
      </header>

      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-gray-600">Total Income</div>
          <div className="text-2xl font-semibold">₹{summary ? summary.totalIncome : 0}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-gray-600">Total Expense</div>
          <div className="text-2xl font-semibold">₹{summary ? summary.totalExpense : 0}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <div className="text-sm text-gray-600">Balance</div>
          <div className="text-2xl font-semibold">₹{summary ? (summary.totalIncome - summary.totalExpense) : 0}</div>
        </div>
      </section>

      <section className="mt-8 bg-white p-4 rounded shadow">
        <h2 className="text-xl mb-2">Monthly Expenses (last 12 months)</h2>
        {summary ? <D3ExpenseChart data={summary.monthlyExpenses} /> : <div>Loading chart...</div>}
      </section>
    </div>
  );
}
