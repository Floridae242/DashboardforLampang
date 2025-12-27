import React from 'react';
import ZoneCard from '../components/widgets/ZoneCard';
import VisitorChart from '../components/widgets/VisitorChart';
import KPICard from '../components/widgets/KPICard';
import PopularExhibitions from '../components/widgets/PopularExhibitions';
import StaffRatio from '../components/widgets/StaffRatio';
import GaugeChart from '../components/widgets/GaugeChart';
import ParkingCard from '../components/widgets/ParkingCard';
import NotificationPanel from '../components/widgets/NotificationPanel';
import DataTable from '../components/widgets/DataTable';
import StatCard from '../components/widgets/StatCard';
import Card from '../components/common/Card';

const Dashboard = () => {
    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
            {/* Left Main Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                {/* Zone Status Row */}
                <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)', marginBottom: '16px' }}>โซนทั้งหมด (All Zones)</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                        <ZoneCard
                            zone="Zone A"
                            title="โซนประตูม้า"
                            description="พื้นที่หน้าร้าน โชว์อัตลักษณ์ของดีเมืองลำปาง"
                            color="#ff4d4f"
                            status="Active"
                            stats={{ pm25: 42, temp: 32, people: 143 }}
                        />
                        <ZoneCard
                            zone="Zone B"
                            title="โซนลานจอดรถ"
                            description="จุดถ่ายรูปกับวัฒนธรรมเก่า พื้นที่จอดรถ"
                            color="#52c41a"
                            status="Active"
                            stats={{ pm25: 35, temp: 31, people: 82 }}
                        />
                        <ZoneCard
                            zone="Zone C"
                            title="โซนเวทีกลาง"
                            description="พื้นที่จัดนิทรรศการ แสงสีเสียง Street Food"
                            color="#ffb547"
                            status="Active"
                            stats={{ pm25: 28, temp: 30, people: 59 }}
                        />
                    </div>
                </div>

                {/* Main Analytics Chart */}
                <Card>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>กราฟจำนวนคนเข้าใช้ (Visitor Trends)</h3>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <select style={{ border: '1px solid var(--color-border)', borderRadius: '8px', padding: '4px 8px', color: 'var(--color-text-secondary)' }}>
                                <option>Weekly</option>
                                <option>Monthly</option>
                            </select>
                        </div>
                    </div>
                    <VisitorChart />
                </Card>

                {/* Secondary Analytics Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <PopularExhibitions />
                    <Card>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--color-text-primary)', marginBottom: '16px' }}>Staff Ratio</h3>
                        <StaffRatio />
                    </Card>
                </div>

                {/* Data Table */}
                <DataTable />
            </div>

            {/* Right Sidebar Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                {/* Critical Stats */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <StatCard
                        title="Critical Alerts"
                        value="3"
                        variant="alert"
                    />
                    <StatCard
                        title="Total Visitors Today"
                        value="1,284"
                        variant="standard"
                    />
                    <StatCard
                        title="Active Sensors"
                        value="45/48"
                        variant="standard"
                    />
                </div>

                {/* Notifications Panel (Vertical) */}
                <Card style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <NotificationPanel />
                </Card>

                {/* Parking Summary */}
                <Card>
                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px', color: 'var(--color-text-primary)' }}>Parking Status</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>Zone A</span>
                            <span style={{ fontWeight: 'bold', color: '#ff4d4f' }}>Full</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: '#f0f0f0', borderRadius: '3px' }}>
                            <div style={{ width: '95%', height: '100%', background: '#ff4d4f', borderRadius: '3px' }}></div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                            <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>Zone B</span>
                            <span style={{ fontWeight: 'bold', color: '#52c41a' }}>Available</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: '#f0f0f0', borderRadius: '3px' }}>
                            <div style={{ width: '45%', height: '100%', background: '#52c41a', borderRadius: '3px' }}></div>
                        </div>
                    </div>
                </Card>

            </div>
        </div>
    );
};

export default Dashboard;
