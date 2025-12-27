import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children }) => {
    const location = useLocation();
    const [title, setTitle] = useState("Main Dashboard");

    useEffect(() => {
        switch (location.pathname) {
            case '/dashboard': setTitle("Main Dashboard"); break;
            case '/zones': setTitle("All Zones"); break;
            case '/events': setTitle("Event Areas"); break;
            case '/notifications': setTitle("Smart Notifications"); break;
            case '/insights': setTitle("Data Insights"); break;
            case '/traffic': setTitle("Traffic & Parking"); break;
            case '/personnel': setTitle("Personnel Management"); break;
            default: setTitle("Dashboard");
        }
    }, [location]);

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="main-content" style={{ display: 'flex', flexDirection: 'column' }}>
                <Header title={title} breadcrumb={`Pages / ${title}`} />
                <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
