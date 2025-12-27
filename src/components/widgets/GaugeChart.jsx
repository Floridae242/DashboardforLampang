import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Smile } from 'lucide-react';

const GaugeChart = () => {
    const data = [
        { name: 'Value', value: 284, color: '#ff4d4f' },
        { name: 'Remaining', value: 100, color: '#f0f0f0' },
    ];

    const cx = 150;
    const cy = 100;
    const iR = 60;
    const oR = 80;

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="flex justify-between w-full items-center" style={{ marginBottom: '10px' }}>
                <h3 style={{ fontSize: '16px' }}>จำนวนคนแบบเรียลไทม์</h3>
                <Smile size={18} color="#555" />
            </div>

            <div style={{ position: 'relative', width: '200px', height: '160px', display: 'flex', justifyContent: 'center' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            dataKey="value"
                            startAngle={180}
                            endAngle={0}
                            data={data}
                            cx="50%"
                            cy="70%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={0}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div style={{ position: 'absolute', top: '60%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                    <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#ff4d4f' }}>284</div>
                </div>
            </div>

            <div className="w-full flex flex-col gap-2">
                <div className="flex justify-between items-center text-sm">
                    <span>ล่าช้า</span>
                    <div style={{ width: '60%', height: '4px', background: '#f0f0f0', borderRadius: '2px' }}>
                        <div style={{ width: '20%', height: '100%', background: '#52c41a', borderRadius: '2px' }}></div>
                    </div>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span>ปกติ</span>
                    <div style={{ width: '60%', height: '4px', background: '#f0f0f0', borderRadius: '2px' }}>
                        <div style={{ width: '40%', height: '100%', background: '#52c41a', borderRadius: '2px' }}></div>
                    </div>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span>คับคั่ง</span>
                    <div style={{ width: '60%', height: '4px', background: '#f0f0f0', borderRadius: '2px' }}>
                        <div style={{ width: '70%', height: '100%', background: '#ff4d4f', borderRadius: '2px' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GaugeChart;
