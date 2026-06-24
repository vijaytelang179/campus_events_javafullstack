import React from 'react';

const CreateEventForm = ({
    title,
    description,
    location,
    dateTime,
    totalTickets,
    category,
    error,
    categoriesList,
    styles,
    setTitle,
    setDescription,
    setLocation,
    setDateTime,
    setTotalTickets,
    setCategory,
    handleCreateEvent,
}) => (
    <div style={styles.adminPanel}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={styles.panelTitle}>✨ Create New Campus Event</h3>
            <span style={{ padding: '6px 10px', borderRadius: '999px', backgroundColor: '#ecfeff', color: '#0f766e', fontSize: '12px', fontWeight: '700' }}>
                Admin tools
            </span>
        </div>
        {error && <p style={styles.errorText}>{error}</p>}
        <form onSubmit={handleCreateEvent} style={styles.adminForm}>
            <input type="text" placeholder="Event Title" value={title} onChange={(e) => setTitle(e.target.value)} required style={styles.input} />
            <input type="text" placeholder="Location/Venue" value={location} onChange={(e) => setLocation(e.target.value)} required style={styles.input} />
            <input type="datetime-local" value={dateTime} onChange={(e) => setDateTime(e.target.value)} required style={styles.input} />
            <input type="number" placeholder="Total Ticket Capacity" value={totalTickets} onChange={(e) => setTotalTickets(e.target.value)} required style={styles.input} />
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.input}>
                {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>
            <textarea
                placeholder="Event Description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                style={{ ...styles.input, height: '60px', gridColumn: '1 / -1' }}
            />
            <button type="submit" style={styles.createButton}>Publish Event</button>
        </form>
    </div>
);

export default CreateEventForm;
