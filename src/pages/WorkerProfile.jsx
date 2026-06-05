import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, CheckCircle, Briefcase, Award, MessageSquare } from 'lucide-react';

export default function WorkerProfile() {
  const { id } = useParams();

  const profile = {
    name: 'Samuel Nwakaeze',
    rating: 4.9,
    reviews: 127,
    completed: 247,
    location: 'Lagos, Nigeria',
    bio: 'Professional delivery rider with 3+ years experience. Fast, reliable, and courteous service.',
    skills: ['Delivery', 'Courier', 'Logistics', 'Same-day Service'],
    hourlyRate: 5000,
    responseTime: '< 5 mins',
    portfolio: [
      { id: '1', title: 'Document Delivery', completed: 'May 28, 2026', rating: 5 },
      { id: '2', title: 'Package Delivery', completed: 'May 27, 2026', rating: 5 },
      { id: '3', title: 'Express Courier', completed: 'May 26, 2026', rating: 4 },
    ]
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 mb-20 md:mb-0">
      <div className="bg-white rounded-xl border border-surface-container overflow-hidden">
        {/* Header */}
        <div className="p-8 bg-gradient-to-r from-primary to-primary-container">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
              <Briefcase size={48} className="text-primary" />
            </div>
            <div className="flex-grow">
              <h1 className="font-sora font-bold text-3xl text-on-primary mb-2">{profile.name}</h1>
              <div className="flex items-center gap-4 text-on-primary mb-3">
                <span className="flex items-center gap-1">
                  <Star size={20} className="fill-current" />
                  {profile.rating} ({profile.reviews} reviews)
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle size={20} />
                  {profile.completed} completed
                </span>
              </div>
              <p className="text-inverse-on-surface flex items-center gap-2">
                <MapPin size={16} />
                {profile.location}
              </p>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="p-8 border-b border-surface-container">
          <h2 className="font-semibold text-on-surface mb-3">About</h2>
          <p className="text-on-surface-variant mb-6">{profile.bio}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-surface rounded-lg">
              <p className="text-on-surface-variant text-sm">Response Time</p>
              <p className="font-semibold text-on-surface mt-1">{profile.responseTime}</p>
            </div>
            <div className="p-4 bg-surface rounded-lg">
              <p className="text-on-surface-variant text-sm">Hourly Rate</p>
              <p className="font-semibold text-on-surface mt-1">₦{profile.hourlyRate.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-surface rounded-lg">
              <p className="text-on-surface-variant text-sm">Verified</p>
              <p className="font-semibold text-green-600 mt-1">✓ Yes</p>
            </div>
            <div className="p-4 bg-surface rounded-lg">
              <p className="text-on-surface-variant text-sm">Member Since</p>
              <p className="font-semibold text-on-surface mt-1">Jan 2024</p>
            </div>
          </div>

          <h3 className="font-semibold text-on-surface mb-3">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map(skill => (
              <span key={skill} className="px-4 py-2 bg-primary-fixed text-primary rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Portfolio */}
        <div className="p-8 border-b border-surface-container">
          <h2 className="font-semibold text-on-surface mb-4">Recent Work</h2>
          <div className="space-y-3">
            {profile.portfolio.map(work => (
              <div key={work.id} className="flex items-center justify-between p-4 border border-surface-container rounded-lg">
                <div>
                  <p className="font-medium text-on-surface">{work.title}</p>
                  <p className="text-sm text-on-surface-variant">{work.completed}</p>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(work.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-orange-500 text-orange-500" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 flex gap-3">
          <button className="flex-1 bg-primary text-on-primary py-3 rounded-lg font-medium hover:bg-primary-container transition flex items-center justify-center gap-2">
            <Briefcase size={20} />
            Hire This Worker
          </button>
          <button className="flex-1 border border-primary text-primary py-3 rounded-lg font-medium hover:bg-primary-fixed transition flex items-center justify-center gap-2">
            <MessageSquare size={20} />
            Message
          </button>
        </div>
      </div>
    </div>
  );
}
