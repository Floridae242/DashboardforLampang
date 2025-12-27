import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line } from 'recharts';

const data = [
    { name: 'Jan', visitors: 270, trend: 280 },
    { name: 'Feb', visitors: 250, trend: 260 },
    { name: 'Mar', visitors: 320, trend: 200 },
    { name: 'Apr', visitors: 130, trend: 280 },
    { name: 'May', visitors: 280, trend: 250 },
    { name: 'Jun', visitors: 240, trend: 320 },
    { name: 'Jul', visitors: 330, trend: 150 },
    { name: 'Aug', visitors: 70, trend: 100 },
    { name: 'Sep', visitors: 100, trend: 180 },
    { name: 'Oct', visitors: 240, trend: 150 },
    { name: 'Nov', visitors: 130, trend: 250 },
    { name: 'Dec', visitors: 370, trend: 300 },
];

const VisitorChart = () => {
    return (
        <div className="card">
            <div className="flex justify-between items-center" style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px' }}>กราฟจำนวนคนเข้าใช้งานกาดกองต้า</h3>
                <button style={{
                    background: '#faad14',
                    border: 'none',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}>
                    Actions
                </button>
            </div>

            <div style={{ height: '300px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Bar dataKey="visitors" fill="#1890ff" radius={[4, 4, 0, 0]} barSize={30} />
                        <Line type="monotone" dataKey="trend" stroke="#8884d8" strokeWidth={2} dot={false} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default VisitorChart;
