import React from 'react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-6">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-2xl bg-navy-800/5 flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🚌</span>
        </div>
        <h1 className="text-4xl font-extrabold text-text-primary mb-3">404</h1>
        <h2 className="text-xl font-bold text-text-primary mb-2">Route Not Found</h2>
        <p className="text-text-secondary text-sm mb-8">
          Looks like this transit route doesn't exist. Let's get you back on track.
        </p>
        <a href="/" className="btn btn-gold btn-lg">
          Back to Dashboard
        </a>
      </div>
    </div>
  );
}
