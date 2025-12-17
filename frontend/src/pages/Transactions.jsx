import React, { useEffect, useState } from 'react';
import api from '../api/apiClient';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';

export default function Transactions(){
  const [categories, setCategories] = useState([]);
  const [reload, setReload] = useState(false);

  useEffect(() => {
    (async ()=>{
      const { data } = await api.get('/categories');
      setCategories(data);
    })();
  }, [reload]);

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Transactions</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <TransactionForm categories={categories} onSaved={()=>setReload(s=>!s)} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <TransactionList onChange={()=>setReload(s=>!s)} />
        </div>
      </div>
    </div>
  );
}
