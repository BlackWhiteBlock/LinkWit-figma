import { motion } from 'motion/react';
import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUp, ArrowDown } from 'lucide-react';

export function DataAnalyticsDashboard() {
  const stats = [
    { icon: Users, label: '总用户', value: '45,231', change: '+12.5%', trend: 'up' },
    { icon: ShoppingCart, label: '订单量', value: '3,847', change: '+8.2%', trend: 'up' },
    { icon: DollarSign, label: '营收', value: '¥892K', change: '+23.1%', trend: 'up' },
    { icon: TrendingUp, label: '转化率', value: '3.24%', change: '-0.5%', trend: 'down' },
  ];

  const chartData = [
    { value: 30, label: '周一' },
    { value: 45, label: '周二' },
    { value: 38, label: '周三' },
    { value: 65, label: '周四' },
    { value: 52, label: '周五' },
    { value: 78, label: '周六' },
    { value: 85, label: '周日' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 overflow-hidden">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-white text-lg font-bold mb-1">数据分析中心</h3>
        <p className="text-slate-400 text-xs">实时业务监控仪表盘</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="bg-blue-500/10 p-2 rounded-lg">
                  <Icon className="w-4 h-4 text-blue-400" />
                </div>
                <div className={`flex items-center gap-1 text-xs ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="text-white font-bold text-xl">{stat.value}</div>
              <div className="text-slate-400 text-xs">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-white text-sm font-semibold">周销售趋势</h4>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          </div>
        </div>
        
        <div className="flex items-end justify-between h-32 gap-2">
          {chartData.map((data, index) => (
            <div key={data.label} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t"
                initial={{ height: 0 }}
                animate={{ height: `${data.value}%` }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
              />
              <span className="text-slate-500 text-[8px]">{data.label.slice(2)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}
    </div>
  );
}
