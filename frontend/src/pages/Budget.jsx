import React, { useEffect, useState } from 'react';
import api from '../api/apiClient';

export default function Budget() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0,7));
  const [amount, setAmount] = useState('');
  const [info, setInfo] = useState(null);

  const load = async () => {
    const { data } = await api.get(`/budgets/${month}`);
    setInfo(data);
    setAmount(data.budget || '');
  };

  useEffect(()=> { load(); }, [month]);

  const save = async () => {
    await api.post('/budgets', { month, amount: Number(amount) });
    load();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Budget</h1>
      <div className="bg-white p-4 rounded shadow max-w-md">
        <div className="mb-2">
          <label>Month</label>
          <input type="month" value={month} onChange={e=>setMonth(e.target.value)} className="w-full p-2 border rounded"/>
        </div>
        <div className="mb-2">
          <label>Budget Amount</label>
          <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} className="w-full p-2 border rounded"/>
        </div>
        <button onClick={save} className="bg-blue-600 text-white px-3 py-1 rounded">Save Budget</button>

        <div className="mt-4">
          <div>Actual expense: ₹{info?.actualExpense ?? 0}</div>
          <div>Budget: ₹{info?.budget ?? 0}</div>
          <div className="mt-2">
            {info && (
              <div className={`inline-block px-2 py-1 rounded ${info.actualExpense > info.budget ? 'bg-red-200' : 'bg-green-200'}`}>
                {info.actualExpense > info.budget ? 'Over budget' : 'Within budget'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
