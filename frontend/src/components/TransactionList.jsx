import React, { useEffect, useState } from 'react';
import api from '../api/apiClient';

export default function TransactionList({ onChange }) {
  const [txs, setTxs] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({});

  const fetchData = async () => {
    const qs = new URLSearchParams({ page, limit: 8, ...filters }).toString();
    const { data } = await api.get(`/transactions?${qs}`);
    setTxs(data.data); setTotal(data.total);
  };

  useEffect(()=> { fetchData(); }, [page, filters, onChange]);

  const del = async (id) => {
    if (!window.confirm('Delete?')) return;
    await api.delete(`/transactions/${id}`);
    fetchData();
  };

  return (
    <div>
      <div className="mb-2">
        <input type="date" onChange={e=>setFilters(f=>({ ...f, startDate: e.target.value }))} className="border p-1 mr-2"/>
        <input type="date" onChange={e=>setFilters(f=>({ ...f, endDate: e.target.value }))} className="border p-1"/>
      </div>
      <ul>
        {txs.map(tx=>(
          <li key={tx._id} className="flex justify-between py-2 border-b">
            <div>
              <div className="font-semibold">{tx.type} - ₹{tx.amount}</div>
              <div className="text-sm text-gray-600">{new Date(tx.date).toLocaleDateString()} {tx.category?.name ? `• ${tx.category.name}` : ''}</div>
            </div>
            <div>
              <button onClick={()=>del(tx._id)} className="text-red-600">Delete</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex justify-between items-center">
        <div>Showing {txs.length} of {total}</div>
        <div>
          <button onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-2">Prev</button>
          <button onClick={()=>setPage(p=>p+1)} className="px-2">Next</button>
        </div>
      </div>
    </div>
  );
}
