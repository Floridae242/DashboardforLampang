import React from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, MapPin, Clock, Camera } from 'lucide-react';
import Card from '../common/Card';

const NotificationPanel = () => {
    // Data matching Image 2
    const notifications = [
        {
            id: 1,
            title: 'ตรวจพบถนนลื่น / Missing Tiles',
            description: 'Smart Sensor ตรวจพบความชื้นสูงและกระเบื้องทางเดินหลุดหาย อาจเป็นอันตรายต่อผู้สูงอายุและวีลแชร์',
            location: 'Zone A - Main Walkway',
            time: '10 mins ago',
            source: 'Smart CCTV Detected',
            status: 'New',
            type: 'critical', // red
            color: '#ff4d4f'
        },
        {
            id: 2,
            title: 'รถมอเตอร์ไซค์ขับปะปนคนเดินเท้า',
            description: 'กล้อง AI ตรวจพบยานพาหนะในพื้นที่ห้ามเข้า แจ้งเตือนเจ้าหน้าที่เทศกิจแล้ว',
            location: 'Zone B - Entrance',
            time: '25 mins ago',
            source: 'Smart CCTV Detected',
            status: 'In Progress',
            type: 'warning', // yellow
            color: '#ffa940'
        },
        {
            id: 3,
            title: 'แจ้งซ่อมจุดเสี่ยง (Line Chatbot)',
            description: 'ได้รับแจ้งเหตุผ่าน Line Chatbot เรื่องไฟส่องสว่างดับ ดำเนินการแก้ไขแล้ว',
            location: 'Zone C - Stage Area',
            time: '1 hour ago',
            source: 'Smart CCTV Detected',
            status: 'Resolved',
            type: 'good', // green
            color: '#52c41a' // Green
        },
    ];

    const getIcon = (type) => {
        switch (type) {
            case 'critical': return <AlertTriangle size={24} color="#ff4d4f" />;
            case 'warning': return <AlertTriangle size={24} color="#ffa940" />;
            case 'good': return <CheckCircle size={24} color="#52c41a" />;
            default: return <Info size={24} />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'New': return '#ff4d4f';
            case 'In Progress': return '#ffb547';
            case 'Resolved': return '#52c41a';
            default: return '#ccc';
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="flex items-center gap-2">
                <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>เหตุการณ์ / แจ้งเตือน (Notifications)</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {notifications.map((note) => (
                    <div key={note.id} style={{
                        background: '#fff',
                        borderRadius: '16px',
                        padding: '24px',
                        boxShadow: 'var(--shadow-sm)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        borderLeft: `6px solid ${note.color}`,
                    }}>
                        {/* Left Side: Icon + Content */}
                        <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
                            {/* Icon Circle */}
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '50%',
                                background: '#f4f7fe',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                {getIcon(note.type)}
                            </div>

                            {/* Content Text */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>
                                    {note.title}
                                </h3>
                                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: '1.6', maxWidth: '85%' }}>
                                    {note.description}
                                </p>
                                <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <MapPin size={14} /> {note.location}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Clock size={14} /> {note.time}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Camera size={14} /> {note.source}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Status + Button (Vertical Alignment) */}
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end', height: '100%', minHeight: '100px', gap: '16px' }}>
                            <span style={{
                                background: getStatusColor(note.status),
                                color: '#fff',
                                padding: '4px 12px',
                                borderRadius: '20px', // More rounded as per modern pill style
                                fontSize: '12px',
                                fontWeight: 'bold',
                                alignSelf: 'flex-end'
                            }}>
                                {note.status}
                            </span>

                            <button style={{
                                background: 'transparent',
                                border: '1px solid #e0e5f2',
                                padding: '8px 16px',
                                borderRadius: '12px',
                                color: '#2b3674',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                                onMouseEnter={(e) => { e.target.style.background = '#f4f7fe'; }}
                                onMouseLeave={(e) => { e.target.style.background = 'transparent'; }}
                            >
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotificationPanel;
