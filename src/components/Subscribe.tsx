// src\components\Subscribe.tsx

'use client';

import React, { useState } from 'react';
import { PiTerminalBold } from 'react-icons/pi';

const Subscribe: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setEmail('');
  };

  return (
    <div className="max-w-4xl mx-auto mt-4 mb-10">
      <div className="p-8 mx-4 rounded-lg bg-card">
        <h2 className="flex items-center gap-2 mb-4 text-2xl font-bold"><PiTerminalBold />不想錯過下一篇？</h2>
        <p className="mb-4">
          我會把學到的、撞牆的、修好的都寫下來。訂閱一下，少踩幾個我踩過的雷。
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 md:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@gmail.com"
            required
            className="px-4 py-2 grow border-b-2 border-[hsl(var(--border))] focus:outline-none focus:border-[hsl(var(--primary))] transition duration-300"
          />
          <button
            type="submit"
            className="px-6 py-2 text-white transition-colors rounded-full bg-primary hover:bg-primary/90"
          >
            訂閱
          </button>
        </form>
      </div>
    </div>
  );
};

export default Subscribe;
