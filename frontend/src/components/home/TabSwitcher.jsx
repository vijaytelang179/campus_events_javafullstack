import React from 'react';

const TabSwitcher = ({ user, showBookings, bookings, onToggle, styles }) => {
    const isAdmin = user.role === 'CLUB_ADMIN';

    return (
        <div style={styles.tabContainer}>
            <button
                style={!showBookings ? styles.activeTab : styles.inactiveTab}
                onClick={() => onToggle(false)}
            >
                {isAdmin ? 'Manage Event Feed' : 'Explore Events'}
            </button>
            <button
                style={showBookings ? styles.activeTab : styles.inactiveTab}
                onClick={() => onToggle(true)}
            >
                {isAdmin ? `User Registration Log (${bookings.length})` : `My Passes (${bookings.length})`}
            </button>
        </div>
    );
};

export default TabSwitcher;
