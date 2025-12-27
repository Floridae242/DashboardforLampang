import React from 'react';
import { MapPin, Calendar, Users, Music, Utensils, Camera, Plus } from 'lucide-react';
import Card from '../components/common/Card';

const EventCard = ({ title, location, time, category, attendees, imageColor }) => {
    const getIcon = () => {
        switch (category) {
            case 'Culture': return <Camera size={14} />;
            case 'Food': return <Utensils size={14} />;
            case 'Music': return <Music size={14} />;
            default: return <Calendar size={14} />;
        }
    };

    return (
        <Card style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            <div style={{
                width: '120px',
                height: '120px',
                background: imageColor || '#eee',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '14px',
                fontWeight: 'bold',
                flexShrink: 0
            }}>
                {category.toUpperCase()}
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>{title}</h3>
                    <span style={{
                        background: 'var(--color-bg-app)',
                        color: 'var(--color-text-secondary)',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                    }}>
                        {getIcon()} {category}
                    </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', items: 'center', gap: '8px', fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                        <MapPin size={16} />
                        {location}
                    </div>
                    <div style={{ display: 'flex', items: 'center', gap: '8px', fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                        <Calendar size={16} />
                        {time}
                    </div>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Users size={16} style={{ color: 'var(--color-primary)' }} />
                    <span style={{ fontWeight: 'bold', color: 'var(--color-primary)', fontSize: '16px' }}>{attendees}</span>
                    <span style={{ color: 'var(--color-text-tertiary)', fontSize: '14px' }}>กำลังเข้าร่วม</span>
                </div>
            </div>
        </Card>
    );
};

const EventAreas = () => {
    const events = [
        {
            title: 'นิทรรศการ "ของดีเมืองลำปาง"',
            location: 'Zone A (Showroom)',
            time: '16:50 - 20:00',
            category: 'Culture',
            attendees: 143,
            imageColor: '#ff4d4f'
        },
        {
            title: 'เทศกาลอาหาร Street Food',
            location: 'Zone C (Central Stage)',
            time: '17:00 - 22:00',
            category: 'Food',
            attendees: 85,
            imageColor: '#faad14'
        },
        {
            title: 'การแสดงดนตรีพื้นเมือง',
            location: 'Zone C (Stage)',
            time: '18:00 - 19:30',
            category: 'Music',
            attendees: 120,
            imageColor: '#1890ff'
        },
        {
            title: 'จุดถ่ายรูปวัฒนธรรมเก่า',
            location: 'Zone B',
            time: 'ตลอดเวลา',
            category: 'Culture',
            attendees: 45,
            imageColor: '#52c41a'
        }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={18} /> เพิ่มกิจกรรม
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
                {events.map((event, index) => (
                    <EventCard key={index} {...event} />
                ))}
            </div>
        </div>
    );
};

export default EventAreas;
