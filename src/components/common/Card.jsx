import React from 'react';

const Card = ({ children, className = '', style = {}, hover = true }) => {
    return (
        <div
            className={`card ${className}`}
            style={{
                ...style,
                transition: 'all 0.2s ease-in-out',
                cursor: hover ? 'default' : 'auto'
            }}
        >
            {children}
        </div>
    );
};

export default Card;
