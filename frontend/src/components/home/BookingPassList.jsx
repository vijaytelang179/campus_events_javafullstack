import React from 'react';

const BookingPassList = ({ bookings, styles, handleCancelTicket }) => (
    <div style={styles.grid}>
        {bookings.length === 0 ? (
            <p style={styles.empty}>You haven't registered for any events yet.</p>
        ) : (
            bookings.map((b) => (
                <div key={b.id} style={styles.ticketCard}>
                    <div style={styles.ticketBadge}>PAID ENTRY</div>
                    <h3 style={{ margin: '0 0 10px 0' }}>{b.event?.title || 'Event'}</h3>
                    <p style={styles.detail}>📍 {b.event?.location || 'Location unavailable'}</p>
                    <p style={styles.detail}>📅 {new Date(b.event?.dateTime).toLocaleString()}</p>

                    <div style={styles.codeContainer}>
                        <span style={styles.codeLabel}>PASS CODE:</span>
                        <code style={styles.codeValue}>{b.ticketCode}</code>
                    </div>
                    <button onClick={() => handleCancelTicket(b.id)} style={styles.cancelTicketButton}>
                        Cancel Ticket Pass
                    </button>
                </div>
            ))
        )}
    </div>
);

export default BookingPassList;
