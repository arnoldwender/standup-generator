/* ========================================
   Achievement Panel — shows all achievements
   with locked/unlocked state
   ======================================== */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/standup-data';

interface Props {
  unlocked: Set<string>;
}

export default function AchievementPanel({ unlocked }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-6">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full text-left bg-transparent border border-cyan-400/40 p-3 min-h-[44px] font-mono cursor-pointer transition-all hover:bg-cyan-400/10"
      >
        <div className="flex justify-between items-center">
          <span className="text-[0.68rem] tracking-[3px] text-cyan-300">
            ACHIEVEMENTS ({unlocked.size}/{ACHIEVEMENTS.length})
          </span>
          <span aria-hidden="true" className="text-[0.68rem] text-cyan-300">
            {open ? '\u25B2' : '\u25BC'}
          </span>
        </div>

        {/* Mini progress bar */}
        <div className="mt-2 h-1 bg-cyan-400/10 overflow-hidden">
          <motion.div
            className="h-full bg-cyan-400/40"
            initial={false}
            animate={{ width: `${(unlocked.size / ACHIEVEMENTS.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-x border-b border-cyan-400/10"
          >
            <div className="grid grid-cols-2 gap-1 p-2">
              {ACHIEVEMENTS.map((a) => {
                const isUnlocked = unlocked.has(a.id);
                return (
                  <div
                    key={a.id}
                    className="p-2 border transition-all"
                    style={{
                      borderColor: isUnlocked
                        ? 'rgba(255,215,0,0.45)'
                        : 'rgba(103,232,249,0.28)',
                      background: isUnlocked
                        ? 'rgba(255,215,0,0.06)'
                        : '#050b0e',
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg" aria-hidden="true">{isUnlocked ? a.icon : "\u{1F512}"}</span>
                      <div>
                        <div
                          className="text-[0.62rem] tracking-[1px] font-bold"
                          style={{ color: isUnlocked ? '#ffd700' : '#67e8f9' }}
                        >
                          {a.title}
                        </div>
                        <div className="text-[0.58rem] text-cyan-200">
                          {isUnlocked ? a.description : '???'}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
