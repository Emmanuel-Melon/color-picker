import React from 'react';

interface BookCoverProps {
  title: string;
  subtitle: string;
  bgColor: string;
  textColor: string;
  className?: string;
}

const BookCover: React.FC<BookCoverProps> = ({
  title,
  subtitle,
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
      aria-label={`Book cover: ${title}`}
    >
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(135deg, ${textColor}1a 0%, transparent 15%),
            linear-gradient(225deg, ${textColor}1a 0%, transparent 15%),
            linear-gradient(315deg, ${textColor}1a 0%, transparent 15%),
            linear-gradient(45deg, ${textColor}1a 0%, transparent 15%)
          `,
          border: '2px solid',
          borderImage: 'linear-gradient(45deg, currentColor, transparent) 1',
          borderRadius: 'inherit',
        }}
      />
      <div className="relative z-10">
        <h2 className="text-3xl font-bold mb-2">{title}</h2>
        <p className="text-lg opacity-90">{subtitle}</p>
      </div>
    </div>
  );
};

export default BookCover;
