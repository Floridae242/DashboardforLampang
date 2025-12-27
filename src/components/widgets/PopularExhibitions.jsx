import React from 'react';
import { Medal } from 'lucide-react';

const PopularExhibitions = () => {
    const exhibitions = [
        { name: 'หัตถศิลป์ลำปาง', visitors: 35, max: 100, color: '#52c41a' },
        { name: 'เซรามิกลำปาง', visitors: 22, max: 100, color: '#52c41a' },
    ];

    return (
        <div className="card">
            <div className="flex justify-between items-center" style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px' }}>นิทรรศการที่ได้รับความนิยม</h3>
                <Medal size={18} color="#555" />
            </div>

            <div className="flex flex-col gap-4">
                {exhibitions.map((item, index) => (
                    <div key={index}>
                        <div style={{ marginBottom: '4px', fontWeight: 'bold', fontSize: '16px' }}>{item.name}</div>
                        <div style={{ fontSize: '12px', color: item.color, marginBottom: '4px' }}>{item.visitors} คน</div>
                        <div style={{ width: '100%', height: '6px', background: '#f0f0f0', borderRadius: '3px' }}>
                            <div style={{
                                width: `${(item.visitors / item.max) * 100}%`,
                                height: '100%',
                                background: item.color,
                                borderRadius: '3px'
                            }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PopularExhibitions;
