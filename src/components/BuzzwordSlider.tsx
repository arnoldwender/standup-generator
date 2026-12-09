import { motion } from 'framer-motion';
import type { BuzzwordLevel } from '../data/standup-data';
import { BUZZWORD_LABELS } from '../data/standup-data';

const LEVELS: BuzzwordLevel[] = ['honest', 'middle-management', 'c-suite', 'singularity'];

interface Props {
  level: BuzzwordLevel;
  onChange: (level: BuzzwordLevel) => void;
}

export default function BuzzwordSlider({ level, onChange }: Props) {
  const currentIndex = LEVELS.indexOf(level);

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <label htmlFor="buzzword-density" className="text-[0.68rem] tracking-[3px] text-cyan-300">
          BUZZWORD DENSITY
        </label>
        <output
          htmlFor="buzzword-density"
          aria-live="polite"
          className="text-[0.68rem] tracking-[2px] text-cyan-200"
        >
          <motion.span
            key={level}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {BUZZWORD_LABELS[level]}
          </motion.span>
        </output>
      </div>

      <input
        id="buzzword-density"
        type="range"
        min={0}
        max={3}
        value={currentIndex}
        aria-valuetext={BUZZWORD_LABELS[level]}
        onChange={(e) => onChange(LEVELS[parseInt(e.target.value, 10)])}
        className="buzzword-slider w-full"
      />

      <div className="flex justify-between mt-1">
        {LEVELS.map((l) => (
          <span
            key={l}
            className="text-[0.62rem] tracking-[1px] transition-colors duration-200"
            style={{ color: l === level ? '#00ffff' : '#67e8f9' }}
          >
            {BUZZWORD_LABELS[l].split(' ')[0]}
          </span>
        ))}
      </div>
    </div>
  );
}
