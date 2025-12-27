import React from 'react';
import { Wind, Thermometer, Users, Activity } from 'lucide-react'; // Assuming Icons

const ZoneCard = ({ zone, title, description, stats, color, status = 'Active', isActive = true }) => {
    // stats object: { pm25, temp, people }

    const cardStyle = {
        background: '#fff',
        borderRadius: '20px',
        padding: '24px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        borderTop: `6px solid ${color}`, // Top border colored
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        position: 'relative',
        overflow: 'hidden'
    };

    const statusBadgeStyle = {
        position: 'absolute',
        top: '24px',
        right: '24px',
        background: isActive ? color : '#ccc',
        color: '#fff',
        padding: '4px 12px',
        borderRadius: '6px',
        fontSize: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase'
    };

    const statBoxStyle = {
        background: '#f8f9fa',
        borderRadius: '12px',
        padding: '16px 12px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        flex: 1,
    };

    const statLabelStyle = {
        fontSize: '12px',
        color: '#888',
        marginTop: '4px'
    };

    const statValueStyle = {
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#2b3674'
    };

    return (
        <div style={cardStyle}>
            {/* Header */}
            <div style={{ paddingRight: '60px', marginBottom: '16px' }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#2b3674', marginBottom: '4px' }}>
                    {zone}
                </div>
                {title && (
                    <div style={{ fontSize: '14px', color: '#4318ff', fontWeight: '500', marginBottom: '8px' }}>
                        {title}
                    </div>
                )}
                <p style={{ fontSize: '13px', color: '#707eae', lineHeight: '1.4' }}>
                    {description}
                </p>
            </div>

            {/* Status Badge */}
            <div style={statusBadgeStyle}>
                {status}
            </div>

            {/* Stats Metric Grid */}
            <div style={{ display: 'flex', gap: '12px', marginTop: 'auto', paddingTop: '16px' }}>
                {/* PM2.5 */}
                <div style={statBoxStyle}>
                    <Wind size={18} color="#a3aed0" />
                    <div style={{ textAlign: 'center' }}>
                        <div style={statLabelStyle}>PM2.5</div>
                        <div style={statValueStyle}>{stats?.pm25 || '--'}</div>
                    </div>
                </div>

                {/* Temp */}
                <div style={statBoxStyle}>
                    <Thermometer size={18} color="#a3aed0" />
                    <div style={{ textAlign: 'center' }}>
                        <div style={statLabelStyle}>Temp</div>
                        <div style={statValueStyle}>{stats?.temp || '--'}°C</div>
                    </div>
                </div>

                {/* People */}
                <div style={statBoxStyle}>
                    <Activity size={18} color="#a3aed0" />
                    <div style={{ textAlign: 'center' }}>
                        <div style={statLabelStyle}>People</div>
                        <div style={statValueStyle}>{stats?.people || '--'}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ZoneCard;
