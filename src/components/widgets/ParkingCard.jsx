import React from 'react';

const ParkingCard = ({ zone, count }) => {
    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '14px', color: '#555', marginBottom: '8px' }}>{zone}</h3>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center' }}>
                <span style={{ fontSize: '48px', fontWeight: 'bold' }}>{count}</span>
                <span style={{ fontSize: '14px', color: '#888', marginLeft: '8px' }}>คัน</span>
            </div>
        </div>
    );
};

export default ParkingCard;
