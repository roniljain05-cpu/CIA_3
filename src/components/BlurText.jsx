import { motion } from 'framer-motion';

export function BlurText({ text, className = '', delay = 0.25 }) {
  const words = text.split(' ');

  return (
    <p className={`flex flex-wrap justify-center gap-y-1 ${className}`} aria-label={text}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ filter: 'blur(10px)', opacity: 0, y: 44 }}
          animate={{
            filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
            opacity: [0, 0.52, 1],
            y: [44, -5, 0],
          }}
          transition={{
            duration: 0.7,
            times: [0, 0.5, 1],
            ease: 'easeOut',
            delay: delay + index * 0.09,
          }}
          className="inline-block"
          style={{ marginRight: '0.24em' }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
