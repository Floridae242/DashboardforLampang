import React from 'react';
import { User } from 'lucide-react';

const StaffRatio = () => {
    const zones = [
        { name: 'Zone A', ratio: '4 / 143', label: 'อัตราส่วน' },
        { name: 'Zone B', ratio: '2 / 82', label: 'อัตราส่วน' },
        { name: 'Zone C', ratio: '2 / 59', label: 'อัตราส่วน' },
    ];

    return (
        <div className="card">
            <div className="flex justify-between items-center" style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px' }}>จำนวนเจ้าหน้าที่แต่ละโซน</h3>
                <User size={18} color="#555" />
            </div>

            <div className="flex justify-center gap-4" style={{ marginBottom: '20px' }}>
                <div style={{
                    width: '50px', height: '50px', borderRadius: '50%', border: '4px solid #ff4d4f',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px'
                }}>4</div>
                <div style={{
                    width: '50px', height: '50px', borderRadius: '50%', border: '4px solid #faad14',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px'
                }}>2</div>
                <div style={{
                    width: '50px', height: '50px', borderRadius: '50%', border: '4px solid #faad14',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px'
                }}>2</div>
            </div>

            <div className="flex flex-col gap-2">
                {zones.map((zone, index) => (
                    <div key={index} style={{ background: '#f5f5f5', padding: '8px 12px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                        <span style={{ fontWeight: 'bold' }}>{zone.name}</span>
                        <span>{zone.label} {zone.ratio} คน</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StaffRatio;
