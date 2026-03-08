/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Flower2, Sparkles } from 'lucide-react';

export default function App() {
  const [page, setPage] = useState<'card' | 'letter'>('card');
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenCard = () => {
    setIsOpened(true);
    setTimeout(() => {
      setPage('letter');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4 overflow-hidden">
      <AnimatePresence mode="wait">
        {page === 'card' ? (
          <motion.div
            key="card"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="relative cursor-pointer"
            onClick={!isOpened ? handleOpenCard : undefined}
          >
            <motion.div
              className={`bg-white p-8 rounded-2xl shadow-2xl border-4 border-pink-200 text-center w-80 h-96 flex flex-col items-center justify-center relative ${isOpened ? 'rotate-[-10deg]' : ''}`}
              animate={isOpened ? { y: -500, rotate: -20, opacity: 0 } : {}}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            >
              <Sparkles className="absolute top-4 left-4 text-yellow-400" size={24} />
              <Sparkles className="absolute bottom-4 right-4 text-yellow-400" size={24} />
              <Flower2 className="text-pink-500 mb-4" size={64} />
              <h1 className="text-3xl font-serif font-bold text-pink-600 mb-2">Chúc mừng ngày 8-3</h1>
              <p className="text-2xl font-serif text-pink-400">Ngọc Linh</p>
              <Heart className="text-red-400 mt-6 animate-pulse" size={48} />
            </motion.div>

            {isOpened && (
              <motion.div
                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 1, y: -200, scale: 1, rotate: 10 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg border border-pink-100 w-64 text-center"
              >
                <p className="text-pink-800 font-serif">Gửi Ngọc Linh...</p>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-pink-100 to-rose-200 p-8 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-white/50"
          >
            <Heart className="text-red-500 mx-auto mb-6 animate-bounce" size={48} />
            <p className="text-xl font-serif text-pink-900 leading-relaxed">
              Chúc Ngọc Linh một ngày 8-3 thật nhiều niềm vui, luôn xinh đẹp, hạnh phúc và gặp thật nhiều may mắn. 
              Mong rằng nụ cười của bạn sẽ luôn rạng rỡ như những bông hoa trong ngày đặc biệt này.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
