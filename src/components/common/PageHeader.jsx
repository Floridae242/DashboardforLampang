import React from 'react';

const PageHeader = ({ title, subtitle, actions }) => {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
            <div>
                {subtitle && <p style={{ fontSize: '14px', color: '#707eae', marginBottom: '4px' }}>{subtitle}</p>}
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2b3674' }}>{title}</h2>
            </div>
            {actions && <div style={{ display: 'flex', gap: '12px' }}>{actions}</div>}
        </div>
    );
};

export default PageHeader;
