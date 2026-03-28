import { motion } from 'motion/react';
import { Sparkles, Wand2, Image, FileText, Video, Zap } from 'lucide-react';
import { useState } from 'react';

export function AIContentPlatform() {
  const [activeTab, setActiveTab] = useState('text');

  const contentTypes = [
    { id: 'text', label: '文章', icon: FileText },
    { id: 'image', label: '图片', icon: Image },
    { id: 'video', label: '视频', icon: Video },
  ];

  const generatedContent = [
    { title: 'AI产品发布会文案', status: '生成中...', progress: 65 },
    { title: '品牌营销海报设计', status: '已完成', progress: 100 },
    { title: '短视频脚本创作', status: '等待中', progress: 0 },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-violet-950 via-purple-900 to-slate-900 p-6 overflow-hidden relative">
      {/* Animated Background Grid */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '30px 30px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Header */}
      <div className="relative mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-purple-500/20 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-purple-400" />
          </div>
          <h3 className="text-white text-lg font-bold">AI创作中心</h3>
        </div>
        <p className="text-purple-200 text-xs">智能内容生成平台</p>
      </div>

      {/* Content Type Tabs */}
      <div className="relative flex gap-2 mb-6">
        {contentTypes.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              onClick={() => setActiveTab(type.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-all ${
                activeTab === type.id
                  ? 'bg-purple-500 text-white'
                  : 'bg-white/5 text-purple-200 hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs font-semibold">{type.label}</span>
            </button>
          );
        })}
      </div>

      {/* AI Generation Card */}
      <motion.div
        className="relative bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-5 mb-6 overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-400/20 rounded-full blur-2xl" />
        
        <div className="relative">
          <div className="flex items-center gap-2 mb-4">
            <Wand2 className="w-5 h-5 text-purple-300" />
            <h4 className="text-white text-sm font-semibold">AI智能创作</h4>
          </div>

          <textarea
            className="w-full bg-black/20 border border-purple-400/30 rounded-lg p-3 text-white text-sm placeholder-purple-300/50 resize-none mb-4"
            rows={3}
            placeholder="描述你想要创作的内容..."
            defaultValue="写一篇关于未来人工智能发展趋势的深度分析文章..."
          />

          <div className="flex gap-2">
            <motion.button
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg py-2.5 px-4 font-semibold flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Zap className="w-4 h-4" />
              <span className="text-sm">开始生成</span>
            </motion.button>
            <button className="bg-white/10 backdrop-blur-sm text-purple-200 rounded-lg px-4 text-sm hover:bg-white/20 transition-colors">
              高级设置
            </button>
          </div>
        </div>
      </motion.div>

      {/* Generated Content List */}
      <div className="relative">
        <h4 className="text-white text-sm font-semibold mb-3">生成任务</h4>
        <div className="space-y-3">
          {generatedContent.map((content, index) => (
            <motion.div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="text-white text-sm font-medium mb-1">{content.title}</div>
                  <div className="text-purple-300 text-xs">{content.status}</div>
                </div>
                {content.progress === 100 && (
                  <div className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">
                    完成
                  </div>
                )}
              </div>
              
              {content.progress > 0 && content.progress < 100 && (
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${content.progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 4 + 1,
            height: Math.random() * 4 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 2 === 0 ? '#a855f7' : '#ec4899',
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [0, -50],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
