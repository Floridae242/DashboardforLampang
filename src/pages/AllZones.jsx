import React from 'react';
import { MapPin, Wind, Thermometer, Activity } from 'lucide-react';
import Card from '../components/common/Card';
import StatusBadge from '../components/common/StatusBadge';

const ZoneDetailCard = ({ zone, title, description, stats, color }) => {
    return (
        <Card style={{ borderTop: `6px solid ${color}`, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="flex justify-between items-start" style={{ marginBottom: '16px' }}>
                <div>
                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>{zone}</h3>
                    <p style={{ fontSize: '14px', color: 'var(--color-primary)', fontWeight: '500' }}>{title}</p>
                </div>
                <StatusBadge status="Active" type="success" />
            </div>

            <p style={{ marginBottom: '24px', fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: '1.5', flex: 1 }}>
                {description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <div style={{ background: 'var(--color-bg-app)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                    <Wind size={18} className="text-gray mb-2" style={{ margin: '0 auto', color: color }} />
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>PM2.5</div>
                    <div style={{ fontWeight: 'bold', fontSize: '16px', color: 'var(--color-text-primary)' }}>{stats.pm25}</div>
                </div>
                <div style={{ background: 'var(--color-bg-app)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                    <Thermometer size={18} className="text-gray mb-2" style={{ margin: '0 auto', color: color }} />
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Temp</div>
                    <div style={{ fontWeight: 'bold', fontSize: '16px', color: 'var(--color-text-primary)' }}>{stats.temp}°C</div>
                </div>
                <div style={{ background: 'var(--color-bg-app)', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                    <Activity size={18} className="text-gray mb-2" style={{ margin: '0 auto', color: color }} />
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>People</div>
                    <div style={{ fontWeight: 'bold', fontSize: '16px', color: 'var(--color-text-primary)' }}>{stats.people}</div>
                </div>
            </div>
        </Card>
    );
};

const AllZones = () => {
    const zones = [
        {
            zone: 'Zone A',
            title: 'โซนประตูม้า (Showroom)',
            description: 'พื้นที่หน้าร้าน โชว์อัตลักษณ์ของดีเมืองลำปาง เช่น ชามตราไก่ รถมา มีความหนาแน่นสูง',
            color: '#ff4d4f',
            stats: { pm25: 42, temp: 32, people: 143 }
        },
        {
            zone: 'Zone B',
            title: 'โซนลานจอดรถ (Parking & Culture)',
            description: 'จุดถ่ายรูปกับวัฒนธรรมเก่า และพื้นที่จอดรถหลัก',
            color: '#52c41a',
            stats: { pm25: 35, temp: 31, people: 82 }
        },
        {
            zone: 'Zone C',
            title: 'โซนเวทีกลาง (Stage & Events)',
            description: 'พื้นที่จัดนิทรรศการ แสงสีเสียง และ Street Food ต้องการดึงดูดคนเพิ่ม',
            color: '#faad14',
            stats: { pm25: 28, temp: 30, people: 59 }
        }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Header handled by Layout now, but can keep title if desired, or remove since Header has it */}
            {/* Keeping grid layout */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                {zones.map((zone, index) => (
                    <ZoneDetailCard key={index} {...zone} />
                ))}
            </div>

            <Card>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>แผนผังโซน (Zone Map)</h3>
                </div>
                <div style={{
                    height: '400px',
                    background: '#e6f7ff',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px dashed #1890ff',
                    color: '#1890ff'
                }}>
                    <div style={{ textAlign: 'center' }}>
                        <MapPin size={48} style={{ margin: '0 auto 16px' }} />
                        <p style={{ fontWeight: '600', marginBottom: '4px' }}>Interactive Map Placeholder</p>
                        <p style={{ fontSize: '12px', opacity: 0.8 }}>Showing real-time density and sensor locations</p>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default AllZones;
