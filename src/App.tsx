/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CHORES } from './constants';
import { TaskCard } from './components/TaskCard';
import { TutorialModal } from './components/TutorialModal';
import { motion } from 'motion/react';

export default function App() {
  const [selectedChore, setSelectedChore] = useState<typeof CHORES[0] | null>(null);
  const [completedChores, setCompletedChores] = useState<number[]>([]);

  const handleComplete = (id: number) => {
    if (!completedChores.includes(id)) {
      setCompletedChores([...completedChores, id]);
    }
    setSelectedChore(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 p-6 font-sans">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-zinc-900">KidClean Helper 🧹</h1>
        <p className="text-zinc-600 mt-2">Let's make cleaning fun!</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {CHORES.map((chore) => (
          <motion.div key={chore.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <TaskCard
              title={chore.title}
              icon={chore.icon}
              onClick={() => setSelectedChore(chore)}
            />
          </motion.div>
        ))}
      </div>

      {selectedChore && (
        <TutorialModal
          title={selectedChore.title}
          tutorial={selectedChore.tutorial}
          onClose={() => handleComplete(selectedChore.id)}
        />
      )}

      <div className="mt-12 bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
        <h2 className="text-xl font-semibold text-zinc-900 mb-4">Progress</h2>
        <div className="w-full bg-zinc-100 rounded-full h-4">
          <div
            className="bg-emerald-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${(completedChores.length / CHORES.length) * 100}%` }}
          />
        </div>
        <p className="text-zinc-600 mt-2">
          {completedChores.length} / {CHORES.length} chores completed!
        </p>
      </div>
    </div>
  );
}
