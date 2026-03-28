import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { DataAnalyticsDashboard } from './demos/DataAnalyticsDashboard';
import { DigitalWalletApp } from './demos/DigitalWalletApp';
import { AIContentPlatform } from './demos/AIContentPlatform';
import { MobileUIDesign } from './demos/MobileUIDesign';
import { DataVisualizationDashboard } from './demos/DataVisualizationDashboard';

const projects = [
  {
    title: '智能数据分析平台',
    description: '实时数据可视化与AI驱动的商业洞察',
    image: 'https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NzQ1MzY2NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['数据分析', 'AI', 'React'],
    span: 'md:col-span-2 md:row-span-2',
    demo: DataAnalyticsDashboard,
  },
  {
    title: '移动端UI设计',
    description: '现代化组件库与设计规范',
    image: 'https://images.unsplash.com/photo-1759765299418-02dfc7a6ad75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB1aSUyMGRlc2lnbiUyMHN5c3RlbXxlbnwxfHx8fDE3NzQ1MzY2NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['移动端', 'UI/UX'],
    span: 'md:col-span-1',
    demo: MobileUIDesign,
  },
  {
    title: '数字钱包系统',
    description: '安全的加密资产管理与交易解决方案',
    image: 'https://images.unsplash.com/photo-1660811638653-8df94c6ccd87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwd2FsbGV0JTIwY3J5cHRvY3VycmVuY3klMjBhcHB8ZW58MXx8fHwxNzc0NTM2NjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['区块链', 'Fintech'],
    span: 'md:col-span-1',
    demo: DigitalWalletApp,
  },
  {
    title: 'AI驱动内容平台',
    description: '智能内容生成与分发系统',
    image: 'https://images.unsplash.com/photo-1744900647430-965ccc7a6078?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaSUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc0NTM2NjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['AI', '内容管理'],
    span: 'md:col-span-1',
    demo: AIContentPlatform,
  },
  {
    title: '数据可视化仪表盘',
    description: '企业级实时监控与报表系统',
    image: 'https://images.unsplash.com/photo-1758876202980-0a28b744fb24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZCUyMGNoYXJ0cyUyMGdyYXBoc3xlbnwxfHx8fDE3NzQ1MzY2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['数据', '可视化'],
    span: 'md:col-span-2',
    demo: DataVisualizationDashboard,
  },
];

export function ProjectGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="relative min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          >
            真实落地案例
            <motion.span
              className="inline-block ml-4"
              animate={{
                rotate: [0, 15, -15, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Sparkles className="inline w-10 h-10 text-blue-400" />
            </motion.span>
          </motion.h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            从概念到产品，我们帮助客户将想法转化为现实
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, isInView }: { project: typeof projects[0], index: number, isInView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useTransform(mouseY, [-100, 100], [5, -5]);
  const rotateY = useTransform(mouseX, [-100, 100], [-5, 5]);
  
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };
  
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${project.span}`}
      initial={{ opacity: 0, y: 50, rotateX: -20 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, type: 'spring', stiffness: 100 }}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ 
        scale: 1.02,
        zIndex: 10,
      }}
    >
      {/* Animated border */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: 'linear-gradient(45deg, #2563eb, #7c3aed, #2563eb)',
          backgroundSize: '200% 200%',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <div className="absolute inset-[2px] bg-slate-950 rounded-2xl" />
      </motion.div>

      {/* Image */}
      <div className="absolute inset-[2px] rounded-2xl overflow-hidden">
        {/* Show demo UI when hovering if available */}
        {project.demo && isHovered ? (
          <motion.div
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <project.demo />
          </motion.div>
        ) : (
          <>
            <motion.img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              style={{
                transform: 'translateZ(20px)',
              }}
              animate={{
                scale: isHovered ? 1.15 : 1,
              }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
            <motion.div 
              className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"
              animate={{
                opacity: isHovered ? 0.95 : 1,
              }}
            />
          </>
        )}
        
        {/* Scan line effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/30 to-transparent h-full"
          initial={{ y: '-100%' }}
          animate={isHovered && !project.demo ? { y: '200%' } : { y: '-100%' }}
          transition={{
            duration: 1.5,
            repeat: isHovered && !project.demo ? Infinity : 0,
            ease: 'linear',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-6" style={{ transform: 'translateZ(40px)' }}>
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -20 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            animate={isHovered ? {
              rotate: 360,
              scale: [1, 1.2, 1],
            } : {}}
            transition={{
              rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
              scale: { duration: 0.5, repeat: Infinity },
            }}
          >
            <ExternalLink className="w-6 h-6 text-blue-400" />
          </motion.div>
        </motion.div>

        <motion.h3 
          className="text-2xl font-bold text-white mb-2"
          animate={{
            color: isHovered ? '#60a5fa' : '#ffffff',
          }}
        >
          {project.title}
        </motion.h3>
        
        <motion.p 
          className="text-slate-300 mb-4"
          initial={{ opacity: 0.9 }}
          animate={{ opacity: isHovered ? 1 : 0.9 }}
        >
          {project.description}
        </motion.p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, tagIndex) => (
            <motion.span
              key={tag}
              className="px-3 py-1 bg-blue-600/20 border border-blue-500/30 backdrop-blur-sm rounded-full text-sm text-blue-300"
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              animate={isInView ? { opacity: 1, scale: 1, x: 0 } : {}}
              transition={{ 
                duration: 0.4, 
                delay: index * 0.1 + tagIndex * 0.1,
                type: 'spring',
                stiffness: 200,
              }}
              whileHover={{
                scale: 1.1,
                backgroundColor: 'rgba(37, 99, 235, 0.4)',
                borderColor: 'rgba(96, 165, 250, 0.8)',
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          background: 'radial-gradient(circle at center, rgba(37, 99, 235, 0.3) 0%, transparent 70%)',
          opacity: 0,
        }}
        animate={{
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Sparkle particles */}
      {isHovered && [...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 rounded-full"
          style={{
            top: '50%',
            left: '50%',
          }}
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{
            scale: [0, 1, 0],
            x: Math.cos((i / 8) * Math.PI * 2) * 100,
            y: Math.sin((i / 8) * Math.PI * 2) * 100,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}
    </motion.div>
  );
}