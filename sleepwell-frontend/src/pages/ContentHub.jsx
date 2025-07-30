import React, { useState } from 'react';
import contentData from '../data/contentData';
import ContentCard from '../components/ContentCard';
import { motion } from 'framer-motion';

const pageVariants = {
  initial: {
    x: '100vw',
    opacity: 0
  },
  in: {
    x: 0,
    opacity: 1
  },
  out: {
    x: '-100vw',
    opacity: 0
  }
};

const pageTransition = {
  type: 'tween',
  ease: 'easeInOut',
  duration: 0.5
};

const ContentHub = () => {
  const [filter, setFilter] = useState('all');

  const filteredContent = filter === 'all'
    ? contentData
    : contentData.filter(item => item.type === filter);

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="max-w-7xl mx-auto px-4 py-10 bg-[#fdfaf6] min-h-screen"
      style={{ fontFamily: "'Inter Tight', sans-serif" }}
    >
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">Sleep Tips & Guides</h1>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        {['all', 'article', 'video', 'tip'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-full border ${
              filter === type
                ? '	bg-[#876093] text-white'
                : 'bg-white text-gray-800 hover:bg-blue-50'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.map(item => (
          <ContentCard
            key={item.id}
            type={item.type}
            title={item.title}
            description={item.description}
            image={item.image}
            url={item.url}
          />
        ))}
      </div>

      {/* Back to Journal Button */}
      <div className="mt-10 text-center">
        <a
          href="/"
          className="text-[#876093] hover:text-[#55385f] underline font-medium text-sm"
        >
          ← Back to Journal
        </a>
      </div>
    </motion.div>
  );
};

export default ContentHub;
