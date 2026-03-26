import { motion } from 'motion/react';

export function FlowingLight() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Flowing light beams */}
      <motion.div
        className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent"
        animate={{
          y: ['-100%', '100%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      <motion.div
        className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-b from-transparent via-blue-400/20 to-transparent"
        animate={{
          y: ['-100%', '100%'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
          delay: 2,
        }}
      />
      
      <motion.div
        className="absolute top-0 left-3/4 w-1 h-full bg-gradient-to-b from-transparent via-blue-600/20 to-transparent"
        animate={{
          y: ['-100%', '100%'],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'linear',
          delay: 4,
        }}
      />

      {/* Horizontal flowing lights */}
      <motion.div
        className="absolute top-1/3 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      <motion.div
        className="absolute top-2/3 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400/20 to-transparent"
        animate={{
          x: ['100%', '-100%'],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
}
