import React from 'react';

interface BlogCoverProps {
  title: string;
  excerpt: string;
  author?: string;
  bgColor: string;
  textColor: string;
  className?: string;
}

const BlogCover: React.FC<BlogCoverProps> = ({
  title,
  excerpt,
  author,
  bgColor,
  textColor,
  className = ''
}) => {
  return (
    <div 
      className={`relative p-8 rounded-3xl shadow-lg ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        border: '2px solid',
        borderImage: 'linear-gradient(45deg, currentColor, transparent) 1',
        boxShadow: '15px 28px 25px -18px rgba(0, 0, 0, 0.2)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label={`Blog cover: ${title}`}
    >
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(135deg, ${textColor}0d 0%, transparent 20%),
            linear-gradient(225deg, ${textColor}0d 0%, transparent 20%),
            linear-gradient(315deg, ${textColor}0d 0%, transparent 20%),
            linear-gradient(45deg, ${textColor}0d 0%, transparent 20%)
          `,
          border: '2px solid',
          borderImage: 'linear-gradient(45deg, currentColor, transparent) 1',
          borderRadius: 'inherit',
        }}
      />
      <div className="relative z-10">
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
        <p className="text-lg opacity-90 mb-6">{excerpt}</p>
        {author && (
          <p className="text-sm opacity-80 mt-4">By {author}</p>
        )}
        <div className="w-24 h-1.5 bg-current opacity-50 rounded-full mt-6"></div>
      </div>
    </div>
  );
};

export default BlogCover;
