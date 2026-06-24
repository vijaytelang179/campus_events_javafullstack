import React from 'react';
import { styles } from '../styles/dashboardStyles';

const EventCard = ({ ev, user, bookings, handleRegister, handleLeaveWaitlist, handleDeleteEvent }) => {
    const isAlreadyBooked = bookings.some((b) => b.event?.id === ev.id);

    return (
        <div
            style={{
                ...styles.card,
                background: 'linear-gradient(145deg, #ffffff 0%, #f8fbff 100%)',
                border: '1px solid #dbeafe',
                boxShadow: '0 18px 45px rgba(15, 23, 42, 0.06)',
                ':hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 24px 50px rgba(15, 23, 42, 0.12)'
                }
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                <div>
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#0f172a' }}>{ev.title}</h3>
                    <p style={styles.desc}>{ev.description}</p>
                </div>
                <span style={styles.categoryTag}>{ev.category || 'General'}</span>
            </div>
            <div style={{ display: 'grid', gap: '6px', marginTop: '8px' }}>
                <p style={styles.detail}>📍 <strong>Location:</strong> {ev.location}</p>
                <p style={styles.detail}>⏰ <strong>Date:</strong> {new Date(ev.dateTime).toLocaleString()}</p>
                <p style={styles.detail}>🎟️ <strong>Available:</strong> {ev.availableTickets} / {ev.totalTickets}</p>
            </div>
            
            <div style={styles.actionRow}>
                {user.role === 'STUDENT' && (
                    <div>
                        {isAlreadyBooked ? (
                            <button disabled style={styles.disabledBookedButton}>
                                ✓ Already Registered
                            </button>
                        ) : ev.availableTickets > 0 ? (
                            <button
                                onClick={() => handleRegister(ev.id)}
                                style={{
                                    ...styles.actionButton,
                                    ':hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 10px 20px rgba(37, 99, 235, 0.24)'
                                    }
                                }}
                            >
                                Register Now
                            </button>
                        ) : (
                            <div style={styles.waitlistContainer}>
                                <span style={styles.soldOutText}>Sold Out!</span>
                                <div style={styles.waitlistButtonRow}>
                                    <button
                                        onClick={() => handleRegister(ev.id)}
                                        style={{
                                            ...styles.waitlistJoinButton,
                                            ':hover': {
                                                transform: 'translateY(-2px)',
                                                boxShadow: '0 8px 16px rgba(245, 158, 11, 0.2)'
                                            }
                                        }}
                                    >
                                        Join Waitlist
                                    </button>
                                    <button
                                        onClick={() => handleLeaveWaitlist(ev.id)}
                                        style={{
                                            ...styles.waitlistLeaveButton,
                                            ':hover': {
                                                transform: 'translateY(-2px)',
                                                boxShadow: '0 8px 16px rgba(107, 114, 128, 0.2)'
                                            }
                                        }}
                                    >
                                        Leave Waitlist
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {user.role === 'CLUB_ADMIN' && (
                    <button
                        onClick={() => handleDeleteEvent(ev.id)}
                        style={{
                            ...styles.deleteButton,
                            ':hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: '0 10px 20px rgba(220, 38, 38, 0.22)'
                            }
                        }}
                    >
                        Delete Event
                    </button>
                )}
            </div>
        </div>
    );
};

export default EventCard;