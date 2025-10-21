import React from 'react';

type CoverVariant = 'blog' | 'book';

interface CoverProps {
  variant: CoverVariant;
  title: string;
  subtitle?: string;
  excerpt?: string;
  author?: string;
  bgColor: string;
  textColor: string;
  className?: string;
}

const Cover: React.FC<CoverProps> = ({
  variant = 'blog',
  title,
  subtitle,
  excerpt,
  author,
  bgColor,
  textColor,
  className = ''
}) => {
  const isBlog = variant === 'blog';
  
  return (
    <div 
      className={`relative p-8 ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        border: '2px solid',
        borderImage: 'linear-gradient(45deg, currentColor, transparent) 1',
        boxShadow: '15px 28px 25px -18px rgba(0, 0, 0, 0.2)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label={`${variant} cover: ${title}`}
    >
      <div className={isBlog ? 'text-left' : 'text-center'}> 
        <h2 className="text-3xl font-bold mb-2">{title}</h2>
        
        {isBlog && excerpt && (
          <p className="text-lg opacity-90">{excerpt}</p>
        )}
        
        {!isBlog && subtitle && (
          <p className="text-lg opacity-90">{subtitle}</p>
        )}
        
        {author && (
          <p className="text-sm opacity-80 mt-2">By {author}</p>
        )}
      </div>
    </div>
  );
};

export default Cover;
