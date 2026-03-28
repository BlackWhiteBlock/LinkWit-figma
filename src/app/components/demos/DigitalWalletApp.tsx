import { motion } from 'motion/react';
import { Send, ArrowDownLeft, ArrowUpRight, Wallet, TrendingUp, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export function DigitalWalletApp() {
  const [showBalance, setShowBalance] = useState(true);

  const transactions = [
    { type: 'receive', name: '收入转账', amount: '+¥2,500', time: '10:30', icon: ArrowDownLeft, color: 'text-green-400' },
    { type: 'send', name: '在线支付', amount: '-¥189', time: '09:15', icon: ArrowUpRight, color: 'text-red-400' },
    { type: 'receive', name: '投资收益', amount: '+¥1,240', time: '昨天', icon: TrendingUp, color: 'text-green-400' },
  ];

  const cryptoAssets = [
    { symbol: 'BTC', name: 'Bitcoin', amount: '0.0234', value: '¥12,450', change: '+5.2%' },
    { symbol: 'ETH', name: 'Ethereum', amount: '1.234', value: '¥8,920', change: '+3.8%' },
    { symbol: 'USDT', name: 'Tether', amount: '5,000', value: '¥5,000', change: '0.0%' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 p-6 overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Header */}
      <div className="relative mb-6 flex items-center justify-between">
        <div>
          <p className="text-purple-200 text-xs mb-1">欢迎回来</p>
          <h3 className="text-white text-lg font-bold">我的钱包</h3>
        </div>
        <div className="bg-white/10 backdrop-blur-sm p-2 rounded-full">
          <Wallet className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Balance Card */}
      <motion.div
        className="relative bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-5 mb-6 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-400/20 rounded-full blur-xl" />
        
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <p className="text-blue-100 text-xs">总资产</p>
            <button 
              onClick={() => setShowBalance(!showBalance)}
              className="text-white/80 hover:text-white transition-colors"
            >
              {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>
          
          <div className="mb-4">
            <motion.div
              className="text-white text-3xl font-bold"
              animate={{ opacity: showBalance ? 1 : 0.3 }}
            >
              {showBalance ? '¥26,370' : '****'}
            </motion.div>
            <p className="text-blue-100 text-xs mt-1">≈ $3,642 USD</p>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors rounded-lg py-2 flex items-center justify-center gap-2">
              <Send className="w-4 h-4 text-white" />
              <span className="text-white text-xs font-semibold">转账</span>
            </button>
            <button className="flex-1 bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors rounded-lg py-2 flex items-center justify-center gap-2">
              <ArrowDownLeft className="w-4 h-4 text-white" />
              <span className="text-white text-xs font-semibold">收款</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Crypto Assets */}
      <div className="relative mb-6">
        <h4 className="text-white text-sm font-semibold mb-3">加密资产</h4>
        <div className="space-y-2">
          {cryptoAssets.map((asset, index) => (
            <motion.div
              key={asset.symbol}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center justify-between"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{asset.symbol[0]}</span>
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{asset.symbol}</div>
                  <div className="text-slate-400 text-xs">{asset.amount}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-white text-sm font-semibold">{asset.value}</div>
                <div className="text-green-400 text-xs">{asset.change}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="relative">
        <h4 className="text-white text-sm font-semibold mb-3">最近交易</h4>
        <div className="space-y-2">
          {transactions.map((tx, index) => {
            const Icon = tx.icon;
            return (
              <motion.div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center justify-between"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-slate-700/50 p-2 rounded-lg">
                    <Icon className={`w-4 h-4 ${tx.color}`} />
                  </div>
                  <div>
                    <div className="text-white text-sm">{tx.name}</div>
                    <div className="text-slate-400 text-xs">{tx.time}</div>
                  </div>
                </div>
                <div className={`text-sm font-semibold ${tx.color}`}>
                  {tx.amount}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Animated dots */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-purple-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
}
