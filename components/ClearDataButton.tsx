'use client';

import { useState } from 'react';
import { useGame } from '@/lib/context/GameContext';

export default function ClearDataButton() {
  const { clearData } = useGame();
  const [message, setMessage] = useState('');

  const handleClear = () => {
    if (!window.confirm("Clear your saved Dodecordle data? This erases your progress in today's daily game and can't be undone.")) {
      return;
    }
    setMessage(
      clearData()
        ? 'Your saved data has been cleared.'
        : "Your browser didn't allow this. You can clear this site's data in your browser settings."
    );
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleClear}
        className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
      >
        Clear my data
      </button>
      <p role="status" className="mt-2 text-sm text-gray-300">{message}</p>
    </div>
  );
}
