import React from 'react';
import { Search, Calendar, ChevronDown, Bell } from 'lucide-react';

const Header = ({ title = "Main Dashboard", breadcrumb = "Pages / Dashboard" }) => {
    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '32px',
            background: 'rgba(255, 255, 255, 0.5)',
            backdropFilter: 'blur(10px)',
            padding: '16px 24px',
            borderRadius: 'var(--border-radius)',
            position: 'sticky',
            top: '0',
            zIndex: '100',
            transition: 'var(--transition)'
        }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>{breadcrumb}</span>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--color-text-primary)', margin: 0 }}>
                    {title}
                </h2>
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                background: '#fff',
                padding: '10px 20px',
                borderRadius: '30px',
                boxShadow: 'var(--shadow-sm)'
            }}>
                {/* Search Bar */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'var(--color-bg-app)',
                    borderRadius: '20px',
                    padding: '8px 16px',
                    width: '200px'
                }}>
                    <Search size={16} color="var(--color-text-primary)" style={{ marginRight: '8px' }} />
                    <input
                        type="text"
                        placeholder="Search..."
                        style={{
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            fontSize: '14px',
                            color: 'var(--color-text-primary)',
                            width: '100%'
                        }}
                    />
                </div>

                {/* Date Filter */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                    <Calendar size={18} />
                    <span style={{ fontSize: '14px' }}>Today</span>
                    <ChevronDown size={14} />
                </div>

                {/* Notification */}
                <div style={{ position: 'relative', cursor: 'pointer' }}>
                    <Bell size={20} color="var(--color-text-secondary)" />
                    <span style={{
                        position: 'absolute',
                        top: '-2px',
                        right: '-2px',
                        width: '8px',
                        height: '8px',
                        background: 'var(--color-error)',
                        borderRadius: '50%',
                        border: '2px solid #fff'
                    }}></span>
                </div>

                {/* Profile */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        background: 'var(--color-primary)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '14px',
                        fontWeight: 'bold'
                    }}>
                        AP
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                        <span style={{ fontSize: '14px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>Admin P.</span>
                        <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>City Manager</span>
                    </div>
                    <ChevronDown size={14} color="var(--color-text-secondary)" />
                </div>
            </div>
        </header>
    );
};

export default Header;
