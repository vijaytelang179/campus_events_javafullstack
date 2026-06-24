import React from 'react';

const HomeHeader = ({ user, onLogout, styles }) => (
    <header style={styles.header}>
        <div>
            <div style={{ display: 'inline-block', padding: '6px 10px', borderRadius: '999px', background: 'linear-gradient(135deg, #eef2ff 0%, #dbeafe 100%)', color: '#4338ca', fontSize: '12px', fontWeight: '700', marginBottom: '10px' }}>
                Campus hub • curated experiences
            </div>
            <h1 style={styles.appTitle}>Campus Event Marketplace</h1>
            <p style={styles.welcomeText}>Welcome back, <strong>{user.name}</strong> • {user.role}</p>
        </div>
        <button onClick={onLogout} style={styles.logoutButton}>Logout</button>
    </header>
);

export default HomeHeader;
