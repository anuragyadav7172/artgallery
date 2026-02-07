import React from 'react';

const TribalBorder = ({ className = '', position = 'bottom' }) => {
    const borderStyles = {
        top: 'border-b-4',
        bottom: 'border-t-4',
        left: 'border-r-4',
        right: 'border-l-4',
        all: 'border-4'
    };

    return (
        <div
            className={`
        ${borderStyles[position] || borderStyles.bottom} 
        border-secondary 
        w-full 
        ${className}
      `}
            style={{
                borderImage: `repeating-linear-gradient(45deg, var(--color-secondary), var(--color-secondary) 10px, transparent 10px, transparent 20px) 1`
            }}
        />
    );
};

export default TribalBorder;
