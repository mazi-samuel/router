import React from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Star, User, MessageSquare, CheckCircle } from 'lucide-react';

export default function TaskDetails() {
  const { id } = useParams();

  const task = {
    id,
    title: 'Urgent document delivery to Lekki',
    description: 'Need a fast rider to pick up documents from Lagos Island and deliver to Lekki Phase 1. Documents are sealed.',
    budget: 5000,
    location: 'Lagos Island → Lekki Phase 1',
    deadline: '2026-05-30',
    category: 'Delivery',
    responses: [
      { id: '1', name: 'Samuel Nwakaeze', rating: 4.9, completed: 127, distance: '2km', eta: '5 mins' },
      { id: '2', name: 'Precious Anozie', rating: 4.8, completed: 89, distance: '4km', eta: '10 mins' },
    ]
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 mb-20 md:mb-0">
      <div className="bg-white rounded-xl border border-surface-container overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-surface-container">
          <h1 className="font-sora font-bold text-2xl text-on-surface mb-4">{task.title}</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <DollarSign size={20} className="text-primary" />
              <span>₦{task.budget.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <MapPin size={20} className="text-primary" />
              <span>{task.location}</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Clock size={20} className="text-primary" />
              <span>{task.deadline}</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <MessageSquare size={20} className="text-primary" />
              <span>{task.responses.length} Responses</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="p-6 border-b border-surface-container">
          <h2 className="font-semibold text-on-surface mb-3">About This Task</h2>
          <p className="text-on-surface-variant">{task.description}</p>
        </div>

        {/* Responses */}
        <div className="p-6">
          <h2 className="font-semibold text-on-surface mb-4">Worker Responses ({task.responses.length})</h2>
          <div className="space-y-4">
            {task.responses.map(worker => (
              <div key={worker.id} className="border border-surface-container rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-grow">
                    <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center">
                      <User size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-on-surface">{worker.name}</p>
                      <div className="flex items-center gap-3 text-sm text-on-surface-variant mt-1">
                        <span className="flex items-center gap-1">
                          <Star size={16} className="fill-current text-orange-500" />
                          {worker.rating}
                        </span>
                        <span>{worker.completed} completed</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-primary font-semibold text-lg">₦{task.budget.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-on-surface-variant mb-4">
                  <span>{worker.distance}</span>
                  <span>ETA: {worker.eta}</span>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-primary text-on-primary py-2 rounded-lg font-medium hover:bg-primary-container transition">
                    Accept Offer
                  </button>
                  <button className="flex-1 border border-primary text-primary py-2 rounded-lg font-medium hover:bg-primary-fixed transition">
                    Message
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
