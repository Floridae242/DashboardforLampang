import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, Car, Bell, BarChart2, Users, MapPin } from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { icon: LayoutDashboard, label: 'แดชบอร์ด', path: '/dashboard' },
        { icon: Map, label: 'โซนทั้งหมด', path: '/zones' },
        { icon: MapPin, label: 'พื้นที่จัดงาน', path: '/events' },
        { icon: Bell, label: 'เหตุการณ์ / แจ้งเตือน', path: '/notifications' },
        { icon: BarChart2, label: 'ตัวชี้วัด / ข้อมูลเชิงลึก', path: '/insights' },
        { icon: Car, label: 'การจราจร / ที่จอด', path: '/traffic' },
        { icon: Users, label: 'บุคลากร', path: '/personnel' },
    ];

    return (
        <div style={{
            width: '280px',
            background: '#fff',
            borderRight: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
            padding: '32px 24px',
            height: '100vh',
            position: 'sticky',
            top: 0
        }}>
            <div style={{ marginBottom: '60px', paddingLeft: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '32px', height: '32px', background: 'var(--color-primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>G</div>
                <h2 style={{ fontSize: '24px', fontWeight: '800', fontFamily: 'var(--font-family)', color: 'var(--color-text-primary)' }}>กาดกองต้า</h2>
            </div>

            <nav style={{ flex: 1 }}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <NavLink
                                to={item.path}
                                style={({ isActive }) => ({
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '14px 20px',
                                    borderRadius: '12px',
                                    textDecoration: 'none',
                                    color: isActive ? '#fff' : 'var(--color-text-secondary)',
                                    background: isActive ? 'var(--color-primary)' : 'transparent',
                                    fontWeight: isActive ? '700' : '500',
                                    transition: 'all 0.2s ease-in-out',
                                    boxShadow: isActive ? '0px 10px 20px rgba(67, 24, 255, 0.15)' : 'none'
                                })}
                            >
                                <item.icon size={20} style={{ marginRight: '16px' }} />
                                <span style={{ fontSize: '15px' }}>{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{
                marginTop: 'auto',
                background: 'linear-gradient(135deg, #868CFF 0%, #4318FF 100%)',
                borderRadius: '20px',
                padding: '24px',
                color: '#fff',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: '-20px',
                    right: '-20px',
                    width: '80px',
                    height: '80px',
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '50%'
                }}></div>
                <h4 style={{ color: '#fff', marginBottom: '8px', fontSize: '16px' }}>Go Pro</h4>
                <p style={{ fontSize: '12px', opacity: 0.9, marginBottom: '16px' }}>Upgrade for more features</p>
                <button style={{
                    background: 'rgba(255,255,255,0.2)',
                    border: '1px solid rgba(255,255,255,0.4)',
                    borderRadius: '10px',
                    padding: '8px 16px',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backdropFilter: 'blur(10px)'
                }}>
                    Upgrade Now
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
