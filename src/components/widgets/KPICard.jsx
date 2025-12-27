import React from 'react';
import { HelpCircle } from 'lucide-react';

const KPICard = ({ title, value, unit, trend, trendValue }) => {
    const isPositive = trend === 'up';

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="flex justify-between items-start" style={{ marginBottom: '8px' }}>
                <h3 style={{ fontSize: '16px', color: '#555' }}>{title}</h3>
                <HelpCircle size={16} color="#ccc" />
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '32px', fontWeight: 'bold' }}>{value}</span>
                {unit && <span style={{ fontSize: '14px', color: '#888' }}>{unit}</span>}
            </div>

            {trendValue && (
                <div style={{ marginTop: '8px', fontSize: '12px', color: isPositive ? '#52c41a' : '#ff4d4f' }}>
                    {isPositive ? '▲' : '▼'} {trendValue}
                </div>
            )}
        </div>
    );
};

export default KPICard;
