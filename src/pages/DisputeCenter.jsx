import React, { useState } from 'react';
import { Shield, AlertCircle, CheckCircle, MessageSquare, Upload } from 'lucide-react';

export default function DisputeCenter() {
  const [disputes, setDisputes] = useState([
    {
      id: '1',
      taskTitle: 'Website Design',
      status: 'open',
      reason: 'Work quality not as expected',
      date: '2026-05-20',
      amount: 25000,
    },
    {
      id: '2',
      taskTitle: 'Document Delivery',
      status: 'resolved',
      reason: 'Delivery delay',
      date: '2026-05-15',
      amount: 5000,
    },
  ]);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 mb-20 md:mb-0">
      <div className="mb-8">
        <h1 className="font-sora font-bold text-3xl text-on-surface">Dispute Resolution</h1>
        <p className="text-on-surface-variant mt-2">Safe and fair dispute resolution for all</p>
      </div>

      {/* Info Banner */}
      <div className="bg-primary-fixed border border-primary rounded-xl p-6 mb-8 flex gap-4">
        <Shield className="text-primary flex-shrink-0" size={24} />
        <div>
          <h3 className="font-semibold text-primary mb-2">We Protect Both Parties</h3>
          <p className="text-sm text-on-surface-variant">Our dispute team reviews all evidence fairly and reaches a resolution within 5 business days.</p>
        </div>
      </div>

      {/* File New Dispute */}
      <div className="bg-white rounded-xl border border-surface-container p-8 mb-8">
        <h2 className="font-sora font-bold text-xl text-on-surface mb-6">File a New Dispute</h2>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">Select Task</label>
            <select className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary">
              <option>Choose a task...</option>
              <option>Website Design - ₦25,000</option>
              <option>Logo Creation - ₦15,000</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">Dispute Reason</label>
            <select className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary">
              <option>Quality issue</option>
              <option>Incomplete work</option>
              <option>Deadline missed</option>
              <option>Payment not received</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">Description</label>
            <textarea
              placeholder="Describe the issue in detail..."
              rows="4"
              className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div className="border-2 border-dashed border-surface-container rounded-lg p-6 text-center">
            <Upload className="mx-auto text-on-surface-variant mb-3" size={32} />
            <p className="font-medium text-on-surface mb-1">Upload Evidence</p>
            <p className="text-sm text-on-surface-variant">Images, documents, screenshots</p>
          </div>

          <button className="w-full bg-primary text-on-primary py-3 rounded-lg font-medium hover:bg-primary-container transition">
            File Dispute
          </button>
        </form>
      </div>

      {/* Disputes List */}
      <div className="bg-white rounded-xl border border-surface-container overflow-hidden">
        <div className="p-6 border-b border-surface-container">
          <h2 className="font-sora font-bold text-xl text-on-surface">Your Disputes</h2>
        </div>
        <div className="divide-y divide-surface-container">
          {disputes.map(dispute => (
            <div key={dispute.id} className="p-6 hover:bg-surface transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-on-surface">{dispute.taskTitle}</h3>
                  <p className="text-sm text-on-surface-variant mt-1">{dispute.reason}</p>
                </div>
                <span className={`px-3 py-1 rounded-lg text-sm font-medium flex items-center gap-1 ${
                  dispute.status === 'open'
                    ? 'bg-orange-100 text-orange-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {dispute.status === 'open' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
                  {dispute.status.charAt(0).toUpperCase() + dispute.status.slice(1)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-on-surface-variant">{dispute.date}</span>
                <span className="font-semibold text-on-surface">₦{dispute.amount.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
