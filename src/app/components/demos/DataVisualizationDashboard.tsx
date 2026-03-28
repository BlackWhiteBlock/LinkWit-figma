import { motion } from 'motion/react';
import { TrendingUp, Activity } from 'lucide-react';

export function DataVisualizationDashboard() {
  // Line chart data points
  const lineData = [
    { month: '1月', value: 45, value2: 35 },
    { month: '2月', value: 52, value2: 42 },
    { month: '3月', value: 38, value2: 48 },
    { month: '4月', value: 65, value2: 55 },
    { month: '5月', value: 58, value2: 68 },
    { month: '6月', value: 78, value2: 72 },
  ];

  // Bar chart data
  const barData = [
    { label: '周一', value: 65, color: 'from-blue-500 to-cyan-500' },
    { label: '周二', value: 78, color: 'from-purple-500 to-pink-500' },
    { label: '周三', value: 45, color: 'from-green-500 to-emerald-500' },
    { label: '周四', value: 88, color: 'from-orange-500 to-red-500' },
    { label: '周五', value: 92, color: 'from-yellow-500 to-orange-500' },
  ];

  // Donut chart segments
  const donutData = [
    { label: '产品A', value: 35, color: '#3b82f6', offset: 0 },
    { label: '产品B', value: 25, color: '#8b5cf6', offset: 35 },
    { label: '产品C', value: 20, color: '#ec4899', offset: 60 },
    { label: '产品D', value: 20, color: '#10b981', offset: 80 },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-5 overflow-hidden relative">
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Header */}
      <div className="relative mb-4">
        <h3 className="text-white text-base font-bold mb-1">企业数据看板</h3>
        <p className="text-indigo-300 text-xs">多维度数据可视化分析</p>
      </div>

      <div className="relative grid grid-cols-2 gap-3 h-[calc(100%-4rem)]">
        {/* Left Column - Line Chart */}
        <div className="col-span-2 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <h4 className="text-white text-sm font-semibold">营收趋势对比</h4>
            </div>
            <div className="flex gap-3 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
                <span className="text-slate-400">去年</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                <span className="text-slate-400">今年</span>
              </div>
            </div>
          </div>

          {/* Line Chart */}
          <div className="relative h-28">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[9px] text-slate-500 pr-2">
              <span>100</span>
              <span>50</span>
              <span>0</span>
            </div>

            {/* Chart area */}
            <div className="ml-6 h-full relative">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="absolute w-full border-t border-slate-700/30"
                  style={{ top: `${i * 25}%` }}
                />
              ))}

              {/* SVG Chart */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(59, 130, 246, 0.3)" />
                    <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
                  </linearGradient>
                  <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(168, 85, 247, 0.3)" />
                    <stop offset="100%" stopColor="rgba(168, 85, 247, 0)" />
                  </linearGradient>
                </defs>

                {/* Area 1 */}
                <motion.path
                  d={`M 0,${100 - lineData[0].value} ${lineData.map((d, i) => 
                    `L ${(i / (lineData.length - 1)) * 100},${100 - d.value}`
                  ).join(' ')} L 100,100 L 0,100 Z`}
                  fill="url(#lineGradient1)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Line 1 */}
                <motion.path
                  d={`M 0,${100 - lineData[0].value} ${lineData.map((d, i) => 
                    `L ${(i / (lineData.length - 1)) * 100},${100 - d.value}`
                  ).join(' ')}`}
                  stroke="url(#gradient1)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />

                {/* Area 2 */}
                <motion.path
                  d={`M 0,${100 - lineData[0].value2} ${lineData.map((d, i) => 
                    `L ${(i / (lineData.length - 1)) * 100},${100 - d.value2}`
                  ).join(' ')} L 100,100 L 0,100 Z`}
                  fill="url(#lineGradient2)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />

                {/* Line 2 */}
                <motion.path
                  d={`M 0,${100 - lineData[0].value2} ${lineData.map((d, i) => 
                    `L ${(i / (lineData.length - 1)) * 100},${100 - d.value2}`
                  ).join(' ')}`}
                  stroke="url(#gradient2)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
                />

                {/* Gradients for lines */}
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                  <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>

                {/* Data points */}
                {lineData.map((d, i) => (
                  <g key={i}>
                    <motion.circle
                      cx={`${(i / (lineData.length - 1)) * 100}%`}
                      cy={`${100 - d.value}%`}
                      r="3"
                      fill="#3b82f6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                    />
                    <motion.circle
                      cx={`${(i / (lineData.length - 1)) * 100}%`}
                      cy={`${100 - d.value2}%`}
                      r="3"
                      fill="#a855f7"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1 + i * 0.1 }}
                    />
                  </g>
                ))}
              </svg>

              {/* X-axis labels */}
              <div className="absolute -bottom-5 left-0 right-0 flex justify-between text-[9px] text-slate-500">
                {lineData.map((d) => (
                  <span key={d.month}>{d.month}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Left - Donut Chart */}
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="w-4 h-4 text-purple-400" />
            <h4 className="text-white text-sm font-semibold">销售占比</h4>
          </div>

          <div className="flex items-center justify-between gap-3">
            {/* Donut Chart */}
            <div className="relative w-24 h-24 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                {donutData.map((segment, index) => {
                  const radius = 35;
                  const circumference = 2 * Math.PI * radius;
                  const strokeDasharray = `${(segment.value / 100) * circumference} ${circumference}`;
                  const strokeDashoffset = -((segment.offset / 100) * circumference);

                  return (
                    <motion.circle
                      key={segment.label}
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke={segment.color}
                      strokeWidth="10"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      initial={{ strokeDasharray: `0 ${circumference}` }}
                      animate={{ strokeDasharray }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-white text-lg font-bold">100%</div>
                  <div className="text-slate-400 text-[8px]">总计</div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex-1 space-y-1.5">
              {donutData.map((segment, index) => (
                <motion.div
                  key={segment.label}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: segment.color }}
                    />
                    <span className="text-xs text-slate-300">{segment.label}</span>
                  </div>
                  <span className="text-xs text-white font-semibold">{segment.value}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Right - Bar Chart */}
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-4 h-4 bg-gradient-to-br from-orange-500 to-red-500 rounded" />
            <h4 className="text-white text-sm font-semibold">周活跃度</h4>
          </div>

          <div className="flex items-end justify-between gap-1.5 h-28">
            {barData.map((bar, index) => (
              <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex flex-col justify-end h-full">
                  <motion.div
                    className={`w-full bg-gradient-to-t ${bar.color} rounded-t relative group`}
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.value}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.6, type: 'spring' }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-slate-900 px-2 py-0.5 rounded text-[9px] text-white whitespace-nowrap">
                        {bar.value}%
                      </div>
                    </div>
                  </motion.div>
                </div>
                <span className="text-[9px] text-slate-400">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Glow effects */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Animated particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
            background: i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#a855f7' : '#ec4899',
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2 + Math.random(),
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}
    </div>
  );
}
