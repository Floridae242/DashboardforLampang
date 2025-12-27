import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, BarChart, Bar } from 'recharts';
import { Wind, Thermometer, Zap, CloudRain, Info } from 'lucide-react';
import Card from '../components/common/Card';

const data = [
    { time: '06:00', pm25: 15, temp: 24, energy: 5 },
    { time: '08:00', pm25: 25, temp: 26, energy: 12 },
    { time: '10:00', pm25: 45, temp: 29, energy: 25 },
    { time: '12:00', pm25: 55, temp: 33, energy: 40 },
    { time: '14:00', pm25: 40, temp: 34, energy: 38 },
    { time: '16:00', pm25: 35, temp: 32, energy: 28 },
    { time: '18:00', pm25: 30, temp: 29, energy: 10 },
    { time: '20:00', pm25: 25, temp: 27, energy: 2 },
];

const InsightCard = ({ title, value, unit, icon: Icon, color }) => (
    <Card style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
            background: `${color}15`,
            padding: '16px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <Icon size={24} color={color} />
        </div>
        <div>
            <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>{title}</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>
                {value} <span style={{ fontSize: '14px', color: 'var(--color-text-tertiary)', fontWeight: 'normal' }}>{unit}</span>
            </div>
        </div>
    </Card>
);

const Insights = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
                <InsightCard title="PM 2.5 Average" value="35" unit="µg/m³" icon={Wind} color="#faad14" />
                <InsightCard title="Temperature" value="32" unit="°C" icon={Thermometer} color="#ff4d4f" />
                <InsightCard title="Solar Energy" value="12.5" unit="kW" icon={Zap} color="#52c41a" />
                <InsightCard title="Humidity" value="65" unit="%" icon={CloudRain} color="#1890ff" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '24px' }}>
                <Card>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>คุณภาพอากาศ (PM 2.5 Trend)</h3>
                        <Info size={16} color="var(--color-text-secondary)" />
                    </div>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorPm25" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#faad14" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#faad14" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E5F2" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#a3aed0', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a3aed0', fontSize: 12 }} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Area type="monotone" dataKey="pm25" stroke="#faad14" strokeWidth={3} fillOpacity={1} fill="url(#colorPm25)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>อุณหภูมิ (Temperature Trend)</h3>
                        <Info size={16} color="var(--color-text-secondary)" />
                    </div>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E5F2" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#a3aed0', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a3aed0', fontSize: 12 }} domain={[20, 40]} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Line type="monotone" dataKey="temp" stroke="#ff4d4f" strokeWidth={3} dot={{ r: 4, fill: '#ff4d4f', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            <Card>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>Smart Energy (Solar Rooftop)</h3>
                </div>
                <div style={{
                    background: 'linear-gradient(90deg, #f9f9f9 0%, #f4f7fe 100%)',
                    padding: '32px',
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-around',
                    flexWrap: 'wrap',
                    gap: '24px'
                }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--color-text-secondary)', marginBottom: '8px', fontSize: '14px' }}>Total Energy Generated Today</div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-success)' }}>45.2 <span style={{ fontSize: '18px' }}>kWh</span></div>
                    </div>
                    <div style={{ width: '1px', height: '60px', background: '#e0e5f2' }}></div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--color-text-secondary)', marginBottom: '8px', fontSize: '14px' }}>CO2 Saved</div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-primary)' }}>18.5 <span style={{ fontSize: '18px' }}>kg</span></div>
                    </div>
                    <div style={{ width: '1px', height: '60px', background: '#e0e5f2' }}></div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--color-text-secondary)', marginBottom: '8px', fontSize: '14px' }}>Cost Savings</div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'var(--color-warning)' }}>฿ 225</div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Insights;
