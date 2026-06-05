import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { MapPin, DollarSign, Clock, ChevronDown, Plus, X } from 'lucide-react';
import { uiActions } from '../store';

export default function PostTaskFlow() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    budget: '',
    location: '',
    deadline: '',
    skills: [],
    images: [],
  });

  const categories = [
    'Delivery & Logistics',
    'Home & Cleaning',
    'Tech & Programming',
    'Design & Creative',
    'Admin & Support',
    'Personal Services'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddSkill = (skill) => {
    if (!formData.skills.includes(skill) && skill.trim()) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skill]
      });
    }
  };

  const handleRemoveSkill = (index) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      dispatch(uiActions.setNotification({
        type: 'success',
        title: 'Task Posted Successfully',
        message: 'Your task is now live and workers can see it!'
      }));
      navigate('/dashboard/requester');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-sora font-bold text-2xl text-on-surface">Post a Task</h1>
          <span className="text-on-surface-variant">Step {step} of 3</span>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className={`h-2 flex-grow rounded-full transition ${
                i <= step ? 'bg-primary' : 'bg-surface-container'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl border border-surface-container p-8">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-sora font-bold text-xl text-on-surface mb-6">Task Details</h2>

            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">What do you need done?</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Urgent document delivery to Lekki"
                className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide more details about the task..."
                rows="5"
                className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-sora font-bold text-xl text-on-surface mb-6">Budget & Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">Budget (₦)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3.5 text-on-surface-variant" size={20} />
                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="5000"
                    className="w-full pl-10 pr-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-2">Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 text-on-surface-variant" size={20} />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Lagos, Nigeria"
                  className="w-full pl-10 pr-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-sora font-bold text-xl text-on-surface mb-6">Review Your Task</h2>

            <div className="space-y-4 p-4 bg-surface rounded-lg">
              <div>
                <p className="text-on-surface-variant text-sm">Title</p>
                <p className="font-semibold text-on-surface">{formData.title}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-sm">Budget</p>
                <p className="font-semibold text-on-surface">₦{formData.budget}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-sm">Location</p>
                <p className="font-semibold text-on-surface">{formData.location}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-sm">Description</p>
                <p className="font-semibold text-on-surface">{formData.description}</p>
              </div>
            </div>

            <div className="p-4 bg-primary-fixed rounded-lg border-l-4 border-primary">
              <p className="text-primary font-medium">
                ✓ Once posted, your task will be visible to all workers in your area within minutes!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 gap-4">
        <button
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
          className="px-6 py-3 border border-surface-container rounded-lg font-medium text-on-surface hover:bg-surface transition disabled:opacity-50"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="px-8 py-3 bg-primary text-on-primary rounded-lg font-medium hover:bg-primary-container transition"
        >
          {step === 3 ? 'Post Task' : 'Next'}
        </button>
      </div>
    </div>
  );
}
