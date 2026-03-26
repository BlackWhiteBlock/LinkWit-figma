import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Users, 
  Code, 
  Palette, 
  TestTube, 
  Settings, 
  Zap, 
  Brain,
  ArrowRight 
} from 'lucide-react';

const traditionalSteps = [
  { icon: Users, label: '需求分析', color: 'text-red-400' },
  { icon: Palette, label: 'UI设计', color: 'text-orange-400' },
  { icon: Code, label: '前端开发', color: 'text-yellow-400' },
  { icon: Code, label: '后端开发', color: 'text-green-400' },
  { icon: TestTube, label: '测试', color: 'text-blue-400' },
  { icon: Settings, label: '运维', color: 'text-purple-400' },
];

export function EvolutionComparison() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-20 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-center mb-20 text-white"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          从<motion.span 
            className="text-red-400"
            animate={isInView ? {
              textShadow: [
                '0 0 20px rgba(248, 113, 113, 0)',
                '0 0 20px rgba(248, 113, 113, 0.8)',
                '0 0 20px rgba(248, 113, 113, 0)',
              ],
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >碎片化</motion.span>到
          <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent"> 统一体</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Traditional Mode */}
          <div className="relative">
            <motion.h3
              className="text-2xl font-semibold text-slate-300 mb-8 text-center"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              传统软件开发模式
            </motion.h3>
            
            <div className="grid grid-cols-2 gap-6">
              {traditionalSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.label}
                    className="relative group"
                    initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                    animate={isInView ? { 
                      opacity: 1, 
                      scale: 1,
                      rotate: 0
                    } : {}}
                    transition={{ 
                      duration: 0.6, 
                      delay: 0.3 + index * 0.1,
                      type: 'spring',
                      stiffness: 150,
                    }}
                    whileHover={{
                      scale: 1.05,
                      rotate: Math.random() * 10 - 5,
                    }}
                  >
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-red-500/50 transition-all">
                      <motion.div
                        animate={{
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                      >
                        <Icon className={`${step.color} w-8 h-8 mb-3`} />
                      </motion.div>
                      <p className="text-slate-300 text-sm">{step.label}</p>
                    </div>
                    
                    {/* Chaos effect lines */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute inset-0 border border-red-500/20 rounded-xl pointer-events-none"
                        initial={{ opacity: 0, scale: 1 }}
                        animate={{
                          opacity: [0, 0.5, 0],
                          scale: [1, 1.1 + i * 0.1, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.3 + index * 0.1,
                        }}
                      />
                    ))}
                  </motion.div>
                );
              })}
            </div>
            
            <motion.p
              className="text-slate-400 text-center mt-8"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              多角色协作，沟通成本高，周期长
            </motion.p>
          </div>

          {/* Arrow */}
          <motion.div
            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div 
              className="bg-gradient-to-r from-red-500 via-blue-500 to-blue-600 rounded-full p-4"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(37, 99, 235, 0.5)',
                  '0 0 40px rgba(37, 99, 235, 0.8)',
                  '0 0 20px rgba(37, 99, 235, 0.5)',
                ],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <ArrowRight className="w-8 h-8 text-white" />
            </motion.div>
          </motion.div>

          {/* AI Mode */}
          <div className="relative">
            <motion.h3
              className="text-2xl font-semibold text-slate-300 mb-8 text-center"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              LinkWit AI协作模式
            </motion.h3>
            
            <motion.div
              className="relative mx-auto w-64 h-64"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {/* Central core with enhanced effects */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                <motion.div 
                  className="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center relative"
                  animate={{
                    boxShadow: [
                      '0 0 40px rgba(37, 99, 235, 0.6)',
                      '0 0 80px rgba(37, 99, 235, 0.9)',
                      '0 0 40px rgba(37, 99, 235, 0.6)',
                    ],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    <Brain className="w-16 h-16 text-white" />
                  </motion.div>
                  
                  {/* Multiple pulse effects */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 bg-blue-400 rounded-full"
                      animate={{
                        scale: [1, 2 + i * 0.3, 1],
                        opacity: [0.6, 0, 0.6],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.4,
                      }}
                    />
                  ))}
                  
                  {/* Energy rings */}
                  {[...Array(2)].map((_, i) => (
                    <motion.div
                      key={`ring-${i}`}
                      className="absolute inset-0 border-2 border-blue-300 rounded-full"
                      animate={{
                        scale: [1, 1.5 + i * 0.2],
                        opacity: [0.8, 0],
                        rotate: [0, 180],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.5,
                        ease: 'easeOut',
                      }}
                    />
                  ))}
                </motion.div>
              </motion.div>
              
              {/* Orbiting elements with trails */}
              {traditionalSteps.map((step, index) => {
                const Icon = step.icon;
                const angle = (index / traditionalSteps.length) * 360;
                const radius = 100;
                
                return (
                  <motion.div
                    key={step.label}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      x: -16,
                      y: -16,
                    }}
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: "linear",
                      delay: -(index / traditionalSteps.length) * 15,
                    }}
                  >
                    <motion.div
                      style={{
                        x: Math.cos((angle * Math.PI) / 180) * radius,
                        y: Math.sin((angle * Math.PI) / 180) * radius,
                      }}
                      animate={{
                        rotate: [-360, 0],
                      }}
                      transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "linear",
                        delay: -(index / traditionalSteps.length) * 15,
                      }}
                    >
                      <motion.div 
                        className={`${step.color} bg-slate-800/80 backdrop-blur-sm rounded-full p-2 border-2 border-blue-500/50 relative`}
                        whileHover={{ scale: 1.3 }}
                        animate={{
                          boxShadow: [
                            '0 0 10px rgba(37, 99, 235, 0.3)',
                            '0 0 20px rgba(37, 99, 235, 0.6)',
                            '0 0 10px rgba(37, 99, 235, 0.3)',
                          ],
                        }}
                        transition={{
                          boxShadow: {
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.2,
                          },
                        }}
                      >
                        <Icon className="w-6 h-6" />
                        
                        {/* Particle trail */}
                        <motion.div
                          className="absolute inset-0 rounded-full bg-blue-400"
                          animate={{
                            scale: [1, 1.5],
                            opacity: [0.5, 0],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                          }}
                        />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
            
            <motion.p
              className="text-slate-400 text-center mt-8"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              一人对接，AI统筹全流程，极致高效
            </motion.p>
          </div>
        </div>

        {/* Stats with enhanced animations */}
        <motion.div
          className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <motion.div 
            className="text-center"
            whileHover={{ scale: 1.1, y: -10 }}
          >
            <motion.div 
              className="text-4xl font-bold text-blue-400 mb-2"
              animate={{
                textShadow: [
                  '0 0 20px rgba(96, 165, 250, 0.5)',
                  '0 0 40px rgba(96, 165, 250, 0.8)',
                  '0 0 20px rgba(96, 165, 250, 0.5)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Zap className="inline w-10 h-10 mb-1" />
              10x
            </motion.div>
            <p className="text-slate-400">响应速度</p>
          </motion.div>
          <motion.div 
            className="text-center"
            whileHover={{ scale: 1.1, y: -10 }}
          >
            <motion.div 
              className="text-4xl font-bold text-green-400 mb-2"
              animate={{
                textShadow: [
                  '0 0 20px rgba(74, 222, 128, 0.5)',
                  '0 0 40px rgba(74, 222, 128, 0.8)',
                  '0 0 20px rgba(74, 222, 128, 0.5)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.3,
              }}
            >
              -75%
            </motion.div>
            <p className="text-slate-400">开发周期</p>
          </motion.div>
          <motion.div 
            className="text-center"
            whileHover={{ scale: 1.1, y: -10 }}
          >
            <motion.div 
              className="text-4xl font-bold text-purple-400 mb-2"
              animate={{
                textShadow: [
                  '0 0 20px rgba(192, 132, 252, 0.5)',
                  '0 0 40px rgba(192, 132, 252, 0.8)',
                  '0 0 20px rgba(192, 132, 252, 0.5)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.6,
              }}
            >
              -60%
            </motion.div>
            <p className="text-slate-400">开发成本</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}