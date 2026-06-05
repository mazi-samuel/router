import React, { useState } from 'react';
import { DollarSign, Send, History, TrendingUp, Wallet as WalletIcon } from 'lucide-react';

export default function Wallet() {
  const [balance, setBalance] = useState(85000);
  const [pending, setPending] = useState(12500);
  const [transactions, setTransactions] = useState([
    { id: '1', type: 'credit', description: 'Completed: Website Design', amount: 25000, date: '2026-05-28' },
    { id: '2', type: 'debit', description: 'Posted Task: Delivery', amount: -5000, date: '2026-05-27' },
    { id: '3', type: 'credit', description: 'Completed: Logo Design', amount: 15000, date: '2026-05-26' },
    { id: '4', type: 'debit', description: 'Payout Requested', amount: -50000, date: '2026-05-25' },
  ]);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 mb-20 md:mb-0">
      <h1 className="font-sora font-bold text-3xl text-on-surface mb-8">Wallet</h1>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl p-8">
          <div className="flex items-center justify-between mb-4">
            <p className="opacity-90">Available Balance</p>
            <WalletIcon size={24} />
          </div>
          <p className="font-sora font-bold text-3xl">₦{balance.toLocaleString()}</p>
        </div>

        <div className="bg-gradient-to-br from-tertiary to-tertiary-container text-on-tertiary rounded-xl p-8">
          <div className="flex items-center justify-between mb-4">
            <p className="opacity-90">Pending Earnings</p>
            <TrendingUp size={24} />
          </div>
          <p className="font-sora font-bold text-3xl">₦{pending.toLocaleString()}</p>
        </div>

        <div className="bg-white border border-surface-container rounded-xl p-8">
          <div className="flex items-center justify-between mb-4">
            <p className="text-on-surface-variant">Total Earned</p>
            <DollarSign size={24} className="text-secondary" />
          </div>
          <p className="font-sora font-bold text-3xl text-on-surface">₦250,000</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <button className="flex-1 flex items-center justify-center gap-2 bg-primary text-on-primary py-3 rounded-lg font-medium hover:bg-primary-container transition">
          <Send size={20} />
          Request Payout
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 bg-secondary text-on-secondary py-3 rounded-lg font-medium hover:opacity-90 transition">
          <DollarSign size={20} />
          Add Funds
        </button>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-xl border border-surface-container overflow-hidden">
        <div className="p-6 border-b border-surface-container flex items-center gap-2">
          <History size={24} className="text-on-surface" />
          <h2 className="font-sora font-bold text-xl text-on-surface">Transaction History</h2>
        </div>
        <div className="divide-y divide-surface-container">
          {transactions.map(tx => (
            <div key={tx.id} className="p-6 flex items-center justify-between">
              <div>
                <p className="font-medium text-on-surface">{tx.description}</p>
                <p className="text-sm text-on-surface-variant">{tx.date}</p>
              </div>
              <span className={`font-sora font-bold text-lg ${
                tx.type === 'credit' ? 'text-green-600' : 'text-error'
              }`}>
                {tx.type === 'credit' ? '+' : '-'}₦{Math.abs(tx.amount).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
