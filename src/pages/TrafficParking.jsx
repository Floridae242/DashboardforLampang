import React from 'react';
import { Car, MapPin, Clock, Bus, AlertCircle } from 'lucide-react';
import Card from '../components/common/Card';

const ParkingSpot = ({ zone, total, available, color }) => {
    const percentage = Math.round(((total - available) / total) * 100);

    return (
        <Card style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyItems: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>{zone}</h3>
                <div style={{ flex: 1 }}></div>
                <Car size={24} color={color} />
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', marginBottom: '12px' }}>
                <div style={{ fontSize: '42px', fontWeight: 'bold', lineHeight: '1', color: 'var(--color-text-primary)' }}>{available}</div>
                <div style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>/ {total} available</div>
            </div>

            <div style={{ width: '100%', height: '8px', background: 'var(--color-bg-app)', borderRadius: '4px', marginBottom: '8px' }}>
                <div style={{
                    width: `${percentage}%`,
                    height: '100%',
                    background: color,
                    borderRadius: '4px',
                    transition: 'width 0.3s'
                }}></div>
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px', color: 'var(--color-text-tertiary)' }}>{percentage}% Occupied</div>
        </Card>
    );
};

const TrafficParking = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <ParkingSpot zone="Zone A Parking" total={50} available={23} color="#ff4d4f" />
                <ParkingSpot zone="Zone B Parking" total={100} available={62} color="#52c41a" />
                <ParkingSpot zone="Zone C Parking" total={120} available={95} color="#faad14" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
                <Card>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>Mobility Tracking Map</h3>
                    </div>
                    <div style={{ height: '350px', background: '#e6f7ff', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed #1890ff' }}>
                        <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                            <MapPin size={48} style={{ margin: '0 auto 16px', color: '#1890ff' }} />
                            <p style={{ fontWeight: '600', color: '#1890ff' }}>Real-time Traffic Flow Map</p>
                            <p style={{ fontSize: '12px' }}>Monitoring Motorcycle vs Pedestrian conflicts</p>
                        </div>
                    </div>
                </Card>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <Card style={{ background: '#e6f7ff', border: '1px solid #91d5ff' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                            <div style={{ padding: '8px', background: '#fff', borderRadius: '8px' }}>
                                <Bus size={24} color="#1890ff" />
                            </div>
                            <h3 style={{ fontWeight: 'bold', color: '#0050b3', margin: 0 }}>Smart Bus Stop</h3>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                            <span style={{ color: '#0050b3' }}>Next Bus (Line 1)</span>
                            <span style={{ fontWeight: 'bold', color: '#1890ff', fontSize: '18px' }}>5 mins</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: '#0050b3' }}>Next Bus (Line 2)</span>
                            <span style={{ fontWeight: 'bold', color: '#1890ff', fontSize: '18px' }}>12 mins</span>
                        </div>
                    </Card>

                    <Card>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', color: 'var(--color-text-primary)' }}>Traffic Status</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#52c41a' }}></div> Main Road
                                </span>
                                <span style={{ color: '#52c41a', fontWeight: 'bold' }}>Flowing</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#faad14' }}></div> Zone A Entrance
                                </span>
                                <span style={{ color: '#faad14', fontWeight: 'bold' }}>Slow</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff4d4f' }}></div> Market Street
                                </span>
                                <span style={{ color: '#ff4d4f', fontWeight: 'bold' }}>Congested</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default TrafficParking;
