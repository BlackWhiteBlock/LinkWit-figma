import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { Send, User, Mail, MessageSquare, Check, Sparkles, Zap } from 'lucide-react';

export function ContactForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useTransform(mouseY, [-200, 200], [5, -5]);
  const rotateY = useTransform(mouseX, [-200, 200], [-5, 5]);
  
  const springRotateX = useSpring(rotateX, { stiffness: 100, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 100, damping: 30 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!formRef.current) return;
    const rect = formRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };
  
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-20 px-6">
      {/* Enhanced neural network effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
              x: [0, (Math.random() - 0.5) * 100],
              y: [0, (Math.random() - 0.5) * 100],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut',
            }}
          />
        ))}
        
        {/* Energy streams */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`stream-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            style={{
              width: '100%',
              top: `${20 + i * 15}%`,
              left: 0,
            }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            animate={{
              textShadow: [
                '0 0 20px rgba(37, 99, 235, 0)',
                '0 0 40px rgba(37, 99, 235, 0.3)',
                '0 0 20px rgba(37, 99, 235, 0)',
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            开启合作之旅
            <motion.span
              className="inline-block ml-4"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Sparkles className="inline w-10 h-10 text-blue-400" />
            </motion.span>
          </motion.h2>
          <p className="text-xl text-slate-400">
            让AI与您的创意碰撞出火花
          </p>
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          className="relative bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 md:p-12 overflow-hidden"
          initial={{ opacity: 0, scale: 0.9, rotateX: -15 }}
          animate={isInView ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 100 }}
          style={{
            rotateX: springRotateX,
            rotateY: springRotateY,
            transformStyle: 'preserve-3d',
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Animated gradient border */}
          <motion.div
            className="absolute inset-0 rounded-3xl opacity-50"
            style={{
              background: 'linear-gradient(45deg, #2563eb, #7c3aed, #2563eb, #7c3aed)',
              backgroundSize: '400% 400%',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div className="absolute inset-[2px] bg-slate-900/90 rounded-3xl backdrop-blur-xl" />
          </motion.div>

          {/* Neural pulse on focus */}
          {focusedField && (
            <>
              <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-3xl border-2 border-blue-500"
                    animate={{
                      scale: [1, 1.05 + i * 0.05],
                      opacity: [0.5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </motion.div>
              
              {/* Particle burst */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={`particle-${i}`}
                  className="absolute w-2 h-2 bg-blue-400 rounded-full"
                  style={{
                    top: '50%',
                    left: '50%',
                  }}
                  animate={{
                    x: Math.cos((i / 12) * Math.PI * 2) * 200,
                    y: Math.sin((i / 12) * Math.PI * 2) * 200,
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </>
          )}

          <div className="space-y-6 relative z-10">
            {/* Name field */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.02, x: 5 }}
            >
              <label className="block text-slate-300 mb-2 flex items-center gap-2">
                <motion.div
                  animate={focusedField === 'name' ? { 
                    rotate: 360,
                    scale: [1, 1.2, 1],
                  } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <User className="w-5 h-5 text-blue-400" />
                </motion.div>
                姓名
              </label>
              <motion.input
                type="text"
                required
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="请输入您的姓名"
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                whileFocus={{
                  scale: 1.02,
                  boxShadow: '0 0 20px rgba(37, 99, 235, 0.3)',
                }}
              />
            </motion.div>

            {/* Email field */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.02, x: 5 }}
            >
              <label className="block text-slate-300 mb-2 flex items-center gap-2">
                <motion.div
                  animate={focusedField === 'contact' ? { 
                    rotate: 360,
                    scale: [1, 1.2, 1],
                  } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <Mail className="w-5 h-5 text-blue-400" />
                </motion.div>
                邮箱 / 电话
              </label>
              <motion.input
                type="text"
                required
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="请输入联系方式"
                onFocus={() => setFocusedField('contact')}
                onBlur={() => setFocusedField(null)}
                whileFocus={{
                  scale: 1.02,
                  boxShadow: '0 0 20px rgba(37, 99, 235, 0.3)',
                }}
              />
            </motion.div>

            {/* Message field */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.02, x: 5 }}
            >
              <label className="block text-slate-300 mb-2 flex items-center gap-2">
                <motion.div
                  animate={focusedField === 'message' ? { 
                    rotate: 360,
                    scale: [1, 1.2, 1],
                  } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <MessageSquare className="w-5 h-5 text-blue-400" />
                </motion.div>
                需求简述
              </label>
              <motion.textarea
                required
                rows={5}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                placeholder="请简要描述您的项目需求..."
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                whileFocus={{
                  scale: 1.02,
                  boxShadow: '0 0 20px rgba(37, 99, 235, 0.3)',
                }}
              />
            </motion.div>

            {/* Submit button */}
            <motion.button
              type="submit"
              className="group relative w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl px-6 py-4 font-semibold overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 10px 40px rgba(37, 99, 235, 0.4)',
              }}
              whileTap={{ scale: 0.97 }}
              disabled={submitted}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {submitted ? (
                  <>
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <Check className="w-5 h-5" />
                    </motion.div>
                    提交成功
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    发送消息
                    <motion.div
                      className="inline-block"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Zap className="w-4 h-4" />
                    </motion.div>
                  </>
                )}
              </span>

              {/* Hover effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
              />

              {/* Success pulse */}
              {submitted && (
                <>
                  <motion.div
                    className="absolute inset-0 bg-green-500"
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  />
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-3 h-3 bg-green-300 rounded-full"
                      style={{
                        top: '50%',
                        left: '50%',
                      }}
                      initial={{ scale: 0, x: 0, y: 0 }}
                      animate={{
                        scale: [0, 1, 0],
                        x: Math.cos((i / 8) * Math.PI * 2) * 80,
                        y: Math.sin((i / 8) * Math.PI * 2) * 80,
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 1,
                        delay: i * 0.05,
                      }}
                    />
                  ))}
                </>
              )}
            </motion.button>
          </div>

          {/* Enhanced neural connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
            {[20, 40, 60, 80].map((y, index) => (
              <motion.line
                key={y}
                x1="5%"
                y1={`${y}%`}
                x2="95%"
                y2={`${y}%`}
                stroke={`url(#gradient${index})`}
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={focusedField ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              />
            ))}
            <defs>
              {[0, 1, 2, 3].map((i) => (
                <linearGradient key={i} id={`gradient${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(37, 99, 235, 0)" />
                  <stop offset="50%" stopColor="rgba(37, 99, 235, 0.8)" />
                  <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
                </linearGradient>
              ))}
            </defs>
          </svg>
        </motion.form>

        {/* Info text */}
        <motion.p
          className="text-center text-slate-500 mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          我们承诺24小时内回复您的咨询
          <motion.span
            className="inline-block ml-2"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            ⚡
          </motion.span>
        </motion.p>
      </div>
    </section>
  );
}