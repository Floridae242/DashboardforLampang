import React from 'react';

const StatusBadge = ({ status, type = 'default' }) => {
    const getColors = () => {
        switch (type) {
            case 'success': return { bg: '#05cd99', color: '#fff' };
            case 'warning': return { bg: '#ffb547', color: '#fff' };
            case 'error': return { bg: '#ee5d50', color: '#fff' };
            case 'info': return { bg: '#11cdef', color: '#fff' };
            case 'nav': return { bg: '#e6f7ff', color: '#1890ff' }; // Active Nav
            default: return { bg: '#f4f7fe', color: '#a3aed0' };
        }
    };

    const colors = getColors();

    return (
        <span style={{
            background: colors.bg,
            color: colors.color,
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 'bold',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '60px'
        }}>
            {status}
        </span>
    );
};

export default StatusBadge;
