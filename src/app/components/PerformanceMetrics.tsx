import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useRef, useEffect } from 'react';
import { Zap, TrendingDown, Clock, DollarSign } from 'lucide-react';

interface MetricCardProps {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  delay: number;
  color: string;
}

function MetricCard({ icon: Icon, value, suffix, label, delay, color }: MetricCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        delay,
      });
      return controls.stop;
    }
  }, [isInView, count, value, delay]);

  return (
    <motion.div
      ref={ref}
      className="relative group"
      initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
      animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
      transition={{ duration: 0.8, delay, type: 'spring', stiffness: 100 }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      <div className="relative bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all overflow-hidden">
        {/* Animated background gradient */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
          style={{
            background: `radial-gradient(circle at center, ${color}20 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Orbiting particles */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full opacity-0 group-hover:opacity-100"
            style={{
              background: color,
              top: '50%',
              left: '50%',
            }}
            animate={{
              x: Math.cos((i / 3) * Math.PI * 2) * 60,
              y: Math.sin((i / 3) * Math.PI * 2) * 60,
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.3,
            }}
          />
        ))}

        <div className="relative z-10">
          <motion.div 
            className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${color} mb-4`}
            whileHover={{
              rotate: 360,
              scale: 1.1,
            }}
            transition={{
              rotate: { duration: 0.6 },
              scale: { duration: 0.2 },
            }}
          >
            <Icon className="w-8 h-8 text-white" />
          </motion.div>

          <div className="mb-2">
            <motion.span 
              className="text-5xl font-bold text-white"
              style={{
                textShadow: `0 0 20px ${color}80`,
              }}
            >
              {isInView ? <motion.span>{rounded}</motion.span> : 0}
            </motion.span>
            <motion.span 
              className="text-3xl font-bold text-white"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: delay + 2,
              }}
            >
              {suffix}
            </motion.span>
          </div>

          <p className="text-slate-400 text-lg">{label}</p>
        </div>

        {/* Animated border glow */}
        <motion.div
          className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"
          style={{
            background: `linear-gradient(90deg, ${color}80, transparent, ${color}80)`,
          }}
          animate={{
            backgroundPosition: ['0% 0%', '200% 0%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          style={{
            background: `linear-gradient(45deg, transparent 30%, ${color}20 50%, transparent 70%)`,
            backgroundSize: '200% 200%',
          }}
          animate={{
            backgroundPosition: ['-200% -200%', '200% 200%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>
    </motion.div>
  );
}

export function PerformanceMetrics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const metrics = [
    {
      icon: Zap,
      value: 10,
      suffix: 'x',
      label: '需求响应速度提升',
      color: 'from-yellow-500 to-orange-500',
      colorRaw: '#eab308',
    },
    {
      icon: Clock,
      value: 75,
      suffix: '%',
      label: '开发周期缩短',
      color: 'from-green-500 to-emerald-500',
      colorRaw: '#22c55e',
    },
    {
      icon: TrendingDown,
      value: 60,
      suffix: '%',
      label: '开发成本降低',
      color: 'from-blue-500 to-cyan-500',
      colorRaw: '#3b82f6',
    },
    {
      icon: DollarSign,
      value: 95,
      suffix: '%',
      label: '客户满意度',
      color: 'from-purple-500 to-pink-500',
      colorRaw: '#a855f7',
    },
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-20 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            量化的革命性提升
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            数据说话，用实力证明AI赋能带来的颠覆性改变
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <MetricCard
              key={metric.label}
              icon={metric.icon}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
              delay={0.2 + index * 0.1}
              color={metric.colorRaw}
            />
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="inline-block bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl px-8 py-6">
            <p className="text-slate-300 text-lg mb-2">
              基于超过 <span className="text-blue-400 font-semibold">50+</span> 个项目的真实数据统计
            </p>
            <p className="text-slate-500 text-sm">
              数据更新时间：2026年3月
            </p>
          </div>
        </motion.div>

        {/* Floating light effects */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </section>
  );
}