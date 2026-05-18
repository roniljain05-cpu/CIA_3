import { motion } from 'framer-motion';

const cards = [
  { title: 'ATS Score', value: '94%', color: 'from-emerald-400 to-cyan-300' },
  { title: 'Role Match', value: 'Senior PM', color: 'from-violet-400 to-fuchsia-300' },
  { title: 'Smart Tip', value: '+ Metrics', color: 'from-cyan-300 to-blue-400' },
];

export function FloatingResumeCards() {
  return (
    <div className="relative mx-auto h-[440px] max-w-md lg:max-w-lg">
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [0, -1.5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-4 top-8 w-72 rounded-[2rem] bg-white p-5 text-slate-950 shadow-2xl md:w-80"
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-violetPrime to-cyanPrime" />
          <div>
            <div className="h-3 w-32 rounded-full bg-slate-900" />
            <div className="mt-2 h-2 w-24 rounded-full bg-slate-300" />
          </div>
        </div>
        {[95, 82, 72, 88].map((width) => (
          <div key={width} className="mb-4">
            <div className="mb-2 h-2 w-24 rounded-full bg-slate-200" />
            <div className="h-2 rounded-full bg-slate-100">
              <div className="h-2 rounded-full bg-gradient-to-r from-violetPrime to-cyanPrime" style={{ width: `${width}%` }} />
            </div>
          </div>
        ))}
      </motion.div>
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          animate={{ y: [0, index % 2 ? 18 : -18, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
          className="glass absolute rounded-3xl p-4 text-white shadow-glow"
          style={{ top: 52 + index * 106, right: index === 1 ? 8 : 32 }}
        >
          <div className={`mb-3 h-2 w-20 rounded-full bg-gradient-to-r ${card.color}`} />
          <p className="text-xs text-slate-300">{card.title}</p>
          <p className="mt-1 text-xl font-bold">{card.value}</p>
        </motion.div>
      ))}
    </div>
  );
}
