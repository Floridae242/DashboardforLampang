import React from 'react';
import { Users, Phone, Loader, Briefcase, Plus, FileText } from 'lucide-react';
import Card from '../components/common/Card';

const DepartmentCard = ({ name, role, staffCount, iconColor }) => {
    return (
        <Card hover={true} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: `${iconColor}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
            }}>
                <Briefcase size={28} color={iconColor} />
            </div>

            <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px', color: 'var(--color-text-primary)' }}>{name}</h3>
                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>{role}</p>

                <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--color-text-tertiary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Users size={14} /> <span style={{ fontWeight: '600' }}>{staffCount}</span> Staff
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Phone size={14} /> Ext. {Math.floor(Math.random() * 900) + 100}
                    </div>
                </div>
            </div>
        </Card>
    );
};

const Personnel = () => {
    const departments = [
        { name: 'สำนักปลัด', role: 'City Clerk', staffCount: 45, color: '#1890ff' },
        { name: 'สำนักคลัง', role: 'Finance', staffCount: 28, color: '#52c41a' },
        { name: 'สำนักการช่าง', role: 'Engineering', staffCount: 62, color: '#faad14' },
        { name: 'สำนักสาธารณสุข', role: 'Public Health', staffCount: 35, color: '#ff4d4f' },
        { name: 'สำนักการศึกษา', role: 'Education', staffCount: 120, color: '#722ed1' },
        { name: 'กองการเจ้าหน้าที่', role: 'Personnel Division', staffCount: 15, color: '#eb2f96' },
        { name: 'กองวิชาการและแผนงาน', role: 'Technical & Planning', staffCount: 22, color: '#13c2c2' },
        { name: 'กองพัสดุ', role: 'Supplies Division', staffCount: 18, color: '#fa8c16' },
        { name: 'กองสวัสดิการสังคม', role: 'Social Welfare', staffCount: 30, color: '#a0d911' },
        { name: 'กองส่งเสริมการเกษตร', role: 'Agricultural Promotion', staffCount: 12, color: '#2f54eb' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button style={{
                    background: '#fff',
                    border: '1px solid var(--color-border)',
                    padding: '10px 20px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    color: 'var(--color-text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    <FileText size={16} /> Export CSV
                </button>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={18} /> Add Staff
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
                {departments.map((dept, index) => (
                    <DepartmentCard
                        key={index}
                        name={dept.name}
                        role={dept.role}
                        staffCount={dept.staffCount}
                        iconColor={dept.color}
                    />
                ))}
            </div>
        </div>
    );
};

export default Personnel;
