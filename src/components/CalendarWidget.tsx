import { motion } from 'framer-motion';

interface Props {
  daysSince: number;
}

export default function CalendarWidget({ daysSince }: Props) {
  return (
    <div className="mb-6 border border-cyan-400/40 p-3 text-center">
      <div className="text-[0.65rem] tracking-[3px] text-cyan-300 mb-1">
        DAYS SINCE LAST MEANINGFUL STANDUP CONTRIBUTION
      </div>
      <motion.div
        key={daysSince}
        initial={{ scale: 1.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-3xl font-bold"
        style={{
          color: daysSince > 60 ? '#ff7a7a' : daysSince > 30 ? '#ffaa33' : '#00ffff',
        }}
      >
        {daysSince}
      </motion.div>
      <div className="text-[0.62rem] tracking-[2px] text-cyan-300 mt-1">
        AND COUNTING
      </div>
    </div>
  );
}
