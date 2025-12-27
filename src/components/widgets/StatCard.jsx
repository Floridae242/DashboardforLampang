import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const StatCard = ({ title, value, variant = 'standard' }) => {
    // Styles for 'alert' (Red) vs 'standard' (Blue/White)
    const isAlert = variant === 'alert';

    const cardStyle = {
        background: isAlert ? '#fff5f5' : '#ffffff',
        border: isAlert ? '1px solid #ffccc7' : 'none',
        borderRadius: '24px',
        padding: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%',
        boxShadow: isAlert ? 'none' : '0 2px 8px rgba(0,0,0,0.04)',
    };

    const valueStyle = {
        fontSize: '48px',
        fontWeight: 'bold',
        color: isAlert ? '#cf1322' : '#007aff', // Red or iOS Blue
        lineHeight: '1',
        marginBottom: '4px',
    };

    const titleStyle = {
        fontSize: '16px',
        color: isAlert ? '#cf1322' : '#555',
        fontWeight: '500',
    };

    // Icons
    const IconComponent = isAlert ? AlertTriangle : CheckCircle;
    const iconColor = isAlert ? '#ffccc7' : '#add6ff'; // Lighter color for icon
    const iconStyle = {
        color: iconColor,
        strokeWidth: 1.5,
    };

    return (
        <div style={cardStyle}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={valueStyle}>{value}</span>
                <span style={titleStyle}>{title}</span>
            </div>
            <div>
                <IconComponent size={64} style={iconStyle} />
            </div>
        </div>
    );
};

export default StatCard;
