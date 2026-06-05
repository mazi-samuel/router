import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CheckCircle, Upload, Camera, Zap } from 'lucide-react';

export default function OnboardingFlow() {
  const navigate = useNavigate();
  const { userRole } = useSelector(state => state.auth);
  const [step, setStep] = useState(1);

  const handleComplete = () => {
    navigate(userRole === 'worker' ? '/dashboard/worker' : '/dashboard/requester');
  };

  const steps = [
    {
      title: 'Verify Your Identity',
      description: userRole === 'worker' ? 'Upload your ID for verification' : 'Verify your account for security',
      icon: Camera,
    },
    {
      title: 'Set Up Payment',
      description: 'Add your bank account for payouts',
      icon: Zap,
    },
    {
      title: 'Complete Profile',
      description: userRole === 'worker' ? 'Add your skills and experience' : 'Set your preferences',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface via-surface-bright to-surface-container flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Progress */}
          <div className="h-2 bg-surface-container">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          <div className="p-8 md:p-12">
            {/* Current Step Content */}
            {step <= 3 && (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-4">
                    {React.createElement(steps[step - 1].icon, {
                      size: 32,
                      className: 'text-primary'
                    })}
                  </div>
                  <h1 className="font-sora font-bold text-2xl text-on-surface mb-2">
                    {steps[step - 1].title}
                  </h1>
                  <p className="text-on-surface-variant">{steps[step - 1].description}</p>
                </div>

                {/* Step Content */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="border-2 border-dashed border-surface-container rounded-lg p-12 text-center hover:border-primary transition cursor-pointer">
                      <Upload className="mx-auto text-on-surface-variant mb-3" size={32} />
                      <p className="font-medium text-on-surface mb-1">Upload Your ID</p>
                      <p className="text-sm text-on-surface-variant">Passport, Driver's License, or National ID</p>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-on-surface mb-2">Bank Name</label>
                      <input
                        type="text"
                        placeholder="e.g., Access Bank"
                        className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface mb-2">Account Number</label>
                      <input
                        type="text"
                        placeholder="Enter your account number"
                        className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface mb-2">Account Name</label>
                      <input
                        type="text"
                        placeholder="As shown on bank statement"
                        className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    {userRole === 'worker' ? (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-on-surface mb-2">Your Skills</label>
                          <select className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary">
                            <option>Select skills...</option>
                            <option>Delivery</option>
                            <option>Cleaning</option>
                            <option>Programming</option>
                            <option>Design</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-on-surface mb-2">Years of Experience</label>
                          <input
                            type="number"
                            placeholder="e.g., 3"
                            className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-on-surface mb-2">Preferred Categories</label>
                          <select className="w-full px-4 py-3 border border-surface-container rounded-lg focus:outline-none focus:border-primary">
                            <option>Select categories...</option>
                            <option>Delivery</option>
                            <option>Cleaning</option>
                            <option>Programming</option>
                          </select>
                        </div>
                        <div>
                          <label className="flex items-center gap-2 text-on-surface">
                            <input type="checkbox" className="rounded" />
                            I want to receive notifications about matching tasks
                          </label>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Navigation */}
                <div className="flex gap-4 mt-8">
                  {step > 1 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="px-6 py-3 border border-surface-container rounded-lg font-medium text-on-surface hover:bg-surface transition"
                    >
                      Back
                    </button>
                  )}
                  <button
                    onClick={() => step === 3 ? handleComplete() : setStep(step + 1)}
                    className="flex-1 bg-primary text-on-primary py-3 rounded-lg font-medium hover:bg-primary-container transition"
                  >
                    {step === 3 ? 'Start Using AnyWork' : 'Next'}
                  </button>
                </div>
              </>
            )}

            {/* Completion */}
            {step > 3 && (
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h1 className="font-sora font-bold text-2xl text-on-surface mb-2">
                  Welcome to AnyWork!
                </h1>
                <p className="text-on-surface-variant mb-8">
                  Your profile is ready. Let's start {userRole === 'worker' ? 'finding tasks' : 'posting tasks'}!
                </p>
                <button
                  onClick={handleComplete}
                  className="w-full bg-primary text-on-primary py-3 rounded-lg font-medium hover:bg-primary-container transition"
                >
                  Go to Dashboard
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
