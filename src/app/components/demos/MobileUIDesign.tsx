import { motion } from 'motion/react';
import { Heart, ShoppingBag, Star, Search, Menu, User, Home, Compass, Bell } from 'lucide-react';

export function MobileUIDesign() {
  const products = [
    { name: '无线耳机', price: '¥299', rating: 4.8, image: '🎧' },
    { name: '智能手表', price: '¥1,299', rating: 4.9, image: '⌚' },
    { name: '便携音箱', price: '¥599', rating: 4.7, image: '🔊' },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <motion.div
          className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-br from-blue-300 to-cyan-300 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: 1,
          }}
        />
      </div>

      {/* Mobile Phone Frame */}
      <motion.div
        className="relative w-64 h-full max-h-[520px] bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Phone notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-50">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-slate-800 rounded-full" />
        </div>

        {/* Screen content */}
        <div className="relative w-full h-full bg-white overflow-y-auto">
          {/* Status bar */}
          <div className="h-12 flex items-center justify-between px-6 pt-2">
            <span className="text-xs font-semibold text-slate-700">9:41</span>
            <div className="flex gap-1">
              <div className="w-4 h-3 border-2 border-slate-700 rounded-sm relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-1.5 bg-slate-700" />
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <button className="p-2 bg-slate-100 rounded-xl">
                <Menu className="w-5 h-5 text-slate-700" />
              </button>
              <h1 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                商城
              </h1>
              <button className="p-2 bg-slate-100 rounded-xl">
                <ShoppingBag className="w-5 h-5 text-slate-700" />
              </button>
            </div>

            {/* Search bar */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="搜索商品..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                readOnly
              />
            </motion.div>
          </div>

          {/* Categories */}
          <div className="px-6 mb-4">
            <div className="flex gap-2 overflow-x-auto">
              {['全部', '数码', '家居', '服饰', '美妆'].map((category, index) => (
                <motion.button
                  key={category}
                  className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap ${
                    index === 0
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="px-6 pb-24">
            <div className="grid grid-cols-2 gap-3">
              {products.map((product, index) => (
                <motion.div
                  key={product.name}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Product Image */}
                  <div className="relative h-28 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                    <span className="text-5xl">{product.image}</span>
                    <motion.button
                      className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-md"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart className="w-3 h-3 text-pink-500" />
                    </motion.button>
                  </div>

                  {/* Product Info */}
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-slate-800 mb-1">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs text-slate-600">{product.rating}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                        {product.price}
                      </span>
                      <motion.button
                        className="p-1.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ShoppingBag className="w-3 h-3 text-white" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 safe-area-bottom"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.6, type: 'spring', stiffness: 100 }}
          >
            <div className="flex items-center justify-between">
              {[
                { icon: Home, label: '首页', active: true },
                { icon: Compass, label: '探索', active: false },
                { icon: Bell, label: '消息', active: false },
                { icon: User, label: '我的', active: false },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.label}
                    className="flex flex-col items-center gap-1"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        item.active ? 'text-purple-600' : 'text-slate-400'
                      }`}
                    />
                    <span
                      className={`text-[10px] ${
                        item.active ? 'text-purple-600 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Phone border highlights */}
        <div className="absolute inset-0 rounded-[2.5rem] ring-2 ring-slate-800 pointer-events-none" />
      </motion.div>

      {/* Floating UI elements around phone */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random(),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
}
