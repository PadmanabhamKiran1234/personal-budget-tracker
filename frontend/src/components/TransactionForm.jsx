import React, { useState } from 'react';
import api from '../api/apiClient';

export default function TransactionForm({ categories = [], onSaved }) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [desc, setDesc] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/transactions', { type, amount: Number(amount), date, description: desc, category: category || null });
      setAmount(''); setDesc(''); if (onSaved) onSaved();
    } catch (err) { console.error(err); alert('Error saving'); }
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-2">
        <label className="mr-2">Type</label>
        <select value={type} onChange={e=>setType(e.target.value)} className="border p-1 rounded">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>
      <div className="mb-2">
        <label>Amount</label>
        <input value={amount} onChange={e=>setAmount(e.target.value)} type="number" className="w-full p-2 border rounded"/>
      </div>
      <div className="mb-2">
        <label>Category</label>
        <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full p-2 border rounded">
          <option value="">-- none --</option>
          {categories.map(c=> <option key={c._id} value={c._id}>{c.name} ({c.type})</option>)}
        </select>
      </div>
      <div className="mb-2">
        <label>Date</label>
        <input value={date} onChange={e=>setDate(e.target.value)} type="date" className="w-full p-2 border rounded"/>
      </div>
      <div className="mb-2">
        <label>Description</label>
        <input value={desc} onChange={e=>setDesc(e.target.value)} className="w-full p-2 border rounded"/>
      </div>
      <button className="bg-blue-600 text-white py-2 px-4 rounded">Save</button>
    </form>
  );
}
