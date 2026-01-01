// src\components\Subscribe.tsx

'use client';

import React, { useState } from 'react';

const Subscribe: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log('Subscribing email:', email);
    // Reset form
    setEmail('');
  };

  return (
    <div className="p-8 mt-12 bg-indigo-100 rounded-lg">
      <h2 className="mb-4 text-2xl font-bold">Subscribe to Our Newsletter</h2>
      <p className="mb-4">Stay up to date with our latest posts and updates!</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="px-4 py-2 rounded-lg grow focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="px-6 py-2 text-white transition-colors bg-indigo-600 rounded-lg hover:bg-indigo-700"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default Subscribe;
