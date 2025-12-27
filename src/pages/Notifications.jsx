import React from 'react';
import { AlertTriangle, CheckCircle, Clock, MapPin, Camera, Info } from 'lucide-react';
import Card from '../components/common/Card';
import StatusBadge from '../components/common/StatusBadge';
import StatCard from '../components/widgets/StatCard';

const NotificationItem = ({ type, title, location, time, status, description, color }) => {
    const getIcon = () => {
        switch (type) {
            case 'Safety': return <AlertTriangle size={24} color="#ff4d4f" />;
            case 'Traffic': return <AlertTriangle size={24} color="#ffa940" />;
            default: return <Info size={24} color="#52c41a" />;
        }
    };

    return (
        <Card style={{
            display: 'flex',
            gap: '20px',
            alignItems: 'start',
            borderLeft: `6px solid ${color}`,
            position: 'relative'
        }}>
            <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'var(--color-bg-app)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
            }}>
                {getIcon()}
            </div>

            <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>{title}</h3>
                    <StatusBadge status={status} type={status === 'New' ? 'error' : status === 'In Progress' ? 'warning' : 'success'} />
                </div>

                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>{description}</p>

                <div style={{ display: 'flex', gap: '24px', fontSize: '12px', color: 'var(--color-text-tertiary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} /> {location}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14} /> {time}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Camera size={14} /> Smart CCTV Detected</div>
                </div>
            </div>

            <div style={{ alignSelf: 'center' }}>
                <button style={{
                    border: '1px solid var(--color-border)',
                    background: '#fff',
                    padding: '8px 16px',
                    borderRadius: '12px',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: 'var(--color-text-primary)',
                    transition: 'all 0.2s'
                }}>
                    View Details
                </button>
            </div>
        </Card>
    );
};

const Notifications = () => {
    const alerts = [
        {
            type: 'Safety',
            title: 'ตรวจพบถนนลื่น / Missing Tiles',
            location: 'Zone A - Main Walkway',
            time: '10 mins ago',
            status: 'New',
            description: 'Smart Sensor ตรวจพบความชื้นสูงและกระเบื้องทางเดินหลุดหาย อาจเป็นอันตรายต่อผู้สูงอายุและวีลแชร์',
            color: '#ff4d4f'
        },
        {
            type: 'Traffic',
            title: 'รถมอเตอร์ไซค์ขับปะปนคนเดินเท้า',
            location: 'Zone B - Entrance',
            time: '25 mins ago',
            status: 'In Progress',
            description: 'กล้อง AI ตรวจพบยานพาหนะในพื้นที่ห้ามเข้า แจ้งเตือนเจ้าหน้าที่เทศกิจแล้ว',
            color: '#faad14'
        },
        {
            type: 'Maintenance',
            title: 'แจ้งซ่อมจุดเสี่ยง (Line Chatbot)',
            location: 'Zone C - Stage Area',
            time: '1 hour ago',
            status: 'Resolved',
            description: 'ได้รับแจ้งเหตุผ่าน Line Chatbot เรื่องไฟส่องสว่างดับ ดำเนินการแก้ไขแล้ว',
            color: '#52c41a'
        }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                <StatCard title="Critical Alerts" value="3" variant="alert" />
                <StatCard title="Total Today" value="12" variant="standard" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {alerts.map((alert, index) => (
                    <NotificationItem key={index} {...alert} />
                ))}
            </div>
        </div>
    );
};

export default Notifications;
