import React from 'react';

const ContentCard = ({ type, title, description, image, url }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover"
        />
      )}
      <div className="p-4">
        <span className="text-xs uppercase tracking-widest text-gray-500">{type}</span>
        <h3 className="text-lg font-semibold text-gray-900 mt-1">{title}</h3>
        <p className="text-sm text-gray-600 mt-2">{description}</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-sm text-[#876093] hover:underline"
        >
          {type === 'video' ? 'Watch Video →' : 'Read More →'}
        </a>
      </div>
    </div>
  );
};

export default ContentCard;
