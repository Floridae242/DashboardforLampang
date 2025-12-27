import React from 'react';
import { MoreHorizontal, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const DataTable = () => {
    const data = [
        { id: '#1024', event: 'Sensor Alert: High PM2.5', zone: 'Zone A', time: '10:42 AM', status: 'Warning', date: '27 Dec 2025' },
        { id: '#1023', event: 'Parking Full', zone: 'Zone C', time: '10:30 AM', status: 'Critical', date: '27 Dec 2025' },
        { id: '#1022', event: 'Maintenance Completed', zone: 'Zone B', time: '09:15 AM', status: 'Success', date: '27 Dec 2025' },
        { id: '#1021', event: 'Staff Check-in', zone: 'Office', time: '08:00 AM', status: 'Normal', date: '27 Dec 2025' },
        { id: '#1020', event: 'System Update', zone: 'Server', time: '03:00 AM', status: 'Success', date: '27 Dec 2025' },
    ];

    const getStatusBadge = (status) => {
        let bg, color, icon;
        switch (status) {
            case 'Success': bg = '#E6FFFA'; color = '#05CD99'; icon = CheckCircle; break;
            case 'Warning': bg = '#FFF7E6'; color = '#FFB547'; icon = AlertCircle; break;
            case 'Critical': bg = '#FFE5E5'; color = '#EE5D50'; icon = AlertCircle; break;
            default: bg = '#F4F7FE'; color = '#4318FF'; icon = Clock;
        }
        const Icon = icon;
        return (
            <span style={{
                background: bg,
                color: color,
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                width: 'fit-content'
            }}>
                <Icon size={14} /> {status}
            </span>
        );
    };

    return (
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid #e0e5f2', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#2b3674' }}>Recent Activity Logs</h3>
                <button style={{ background: '#f4f7fe', color: '#4318ff', border: 'none', padding: '8px 16px', borderRadius: '10px', fontWeight: 'bold', fontSize: '12px' }}>
                    See All
                </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #e0e5f2' }}>
                            <th style={{ padding: '16px 24px', textAlign: 'left', color: '#a3aed0', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>ID</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', color: '#a3aed0', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Event</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', color: '#a3aed0', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Zone</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', color: '#a3aed0', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Date & Time</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', color: '#a3aed0', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Status</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', color: '#a3aed0', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, index) => (
                            <tr key={index} style={{ borderBottom: index !== data.length - 1 ? '1px solid #f4f7fe' : 'none', transition: 'background 0.2s' }} className="hover:bg-gray-50">
                                <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: 'bold', color: '#2b3674' }}>{row.id}</td>
                                <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: 'bold', color: '#2b3674' }}>{row.event}</td>
                                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#2b3674' }}>{row.zone}</td>
                                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#2b3674' }}>
                                    <div>{row.date}</div>
                                    <div style={{ fontSize: '12px', color: '#a3aed0' }}>{row.time}</div>
                                </td>
                                <td style={{ padding: '16px 24px' }}>{getStatusBadge(row.status)}</td>
                                <td style={{ padding: '16px 24px' }}>
                                    <MoreHorizontal size={20} color="#a3aed0" style={{ cursor: 'pointer' }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataTable;
