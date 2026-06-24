import React from 'react';

const AdminRoster = ({ bookings, styles, user }) => (
    <div style={styles.rosterContainer}>
        <div style={styles.rosterHeader}>
            <h3 style={styles.rosterTitle}>📋 Student Attendance & Selection Matrix</h3>
        </div>
        <div style={styles.tableWrapper}>
            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>Student Name</th>
                        <th style={styles.th}>Selected Event</th>
                        <th style={styles.th}>Event Category</th>
                        <th style={styles.th}>Pass Code</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.length === 0 ? (
                        <tr>
                            <td colSpan="4" style={{ ...styles.td, textAlign: 'center', color: '#999' }}>
                                No event selections have been made by students yet.
                            </td>
                        </tr>
                    ) : (
                        bookings.map((b, index) => (
                            <tr key={b.id} style={index % 2 === 0 ? styles.rowEven : {}}>
                                <td style={{ ...styles.td, fontWeight: 'bold' }}>
                                    {b.student?.name || b.userName || user.name}
                                </td>
                                <td style={styles.td}>{b.event?.title || 'Unknown Event'}</td>
                                <td style={styles.td}>
                                    <span style={styles.badgeDefault}>{b.event?.category || 'General'}</span>
                                </td>
                                <td style={{ ...styles.td, fontFamily: 'monospace', color: '#007bff' }}>
                                    {b.ticketCode || 'N/A'}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    </div>
);

export default AdminRoster;
