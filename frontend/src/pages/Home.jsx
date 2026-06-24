import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { fetchEvents, createEvent, deleteEvent, fetchStudentBookings } from '../services/api';
import EventCard from '../components/EventCard.jsx';
import HomeHeader from '../components/home/HomeHeader';
import TabSwitcher from '../components/home/TabSwitcher';
import CreateEventForm from '../components/home/CreateEventForm';
import SearchFilters from '../components/home/SearchFilters';
import BookingPassList from '../components/home/BookingPassList';
import AdminRoster from '../components/home/AdminRoster';
import { styles } from '../styles/dashboardStyles.js';

const Home = ({ user, onLogout }) => {
    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]); // Used for student passes OR admin global view
    const [loading, setLoading] = useState(true);
    const [showBookings, setShowBookings] = useState(false);

    // Search & Filter States
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Form states for Admin Event Creation
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [dateTime, setDateTime] = useState('');
    const [totalTickets, setTotalTickets] = useState('');
    const [category, setCategory] = useState('Tech');
    const [error, setError] = useState('');

    const categoriesList = ['Tech', 'Music', 'Sports', 'Workshop', 'Arts', 'Other'];

    useEffect(() => {
        loadDashboardData();
    }, [user, showBookings]);

    const loadDashboardData = async () => {
        setLoading(true);
        try {
            const eventRes = await fetchEvents();
            if (Array.isArray(eventRes.data)) {
                setEvents(eventRes.data);
            }

            if (user.role === 'STUDENT') {
                const bookingRes = await fetchStudentBookings(user.id);
                setBookings(bookingRes.data);
            } else if (user.role === 'CLUB_ADMIN') {
                // Fetching ALL reservations across campus for the Admin roster view
                const allBookingsRes = await axios.get('http://localhost:8080/api/registrations');
                if (Array.isArray(allBookingsRes.data)) {
                    setBookings(allBookingsRes.data);
                }
            }
        } catch (err) {
            console.error("Error loading dashboard data", err);
        }
        setLoading(false);
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const newEvent = {
                title, description, location, category,
                dateTime: new Date(dateTime).toISOString().slice(0, 19),
                totalTickets: parseInt(totalTickets),
                availableTickets: parseInt(totalTickets)
            };
            await createEvent(newEvent, user.id);
            setTitle(''); setDescription(''); setLocation(''); setDateTime(''); setTotalTickets('');
            loadDashboardData();
        } catch (err) {
            setError("Failed to create event.");
        }
    };

    const handleRegister = async (eventId) => {
        try {
            const response = await axios.post(`http://localhost:8080/api/registrations?eventId=${eventId}&studentId=${user.id}`);
            if (response.data.status === "ERROR" || response.data.status === "WAITLISTED") {
                alert(response.data.message);
            } else {
                alert("Successfully registered for the event!");
            }
            loadDashboardData(); 
        } catch (error) {
            alert("An unexpected network error occurred.");
        }
    };

    const handleCancelTicket = async (registrationId) => {
        if (window.confirm("Are you sure you want to cancel this ticket pass? This action cannot be undone.")) {
            try {
                const response = await axios.delete(`http://localhost:8080/api/registrations/${registrationId}`);
                alert(response.data.message);
                loadDashboardData(); 
            } catch (error) {
                alert("Failed to cancel ticket pass.");
            }
        }
    };

    const handleLeaveWaitlist = async (eventId) => {
        try {
            const response = await axios.delete(`http://localhost:8080/api/registrations/waitlist?eventId=${eventId}&studentId=${user.id}`);
            alert(response.data.message);
            loadDashboardData(); 
        } catch (error) {
            alert(error.response?.data?.message || "Failed to leave waitlist.");
        }
    };

    const handleDeleteEvent = async (id) => {
        if (window.confirm("Are you sure?")) {
            try { await deleteEvent(id); loadDashboardData(); } catch (err) { alert("Error deleting event"); }
        }
    };

    const filteredEvents = events.filter(ev => {
        const matchesSearch = ev.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              ev.location.toLowerCase().includes(searchTerm.toLowerCase());
        const eventCategory = ev.category || 'Other';
        const matchesCategory = selectedCategory === 'All' || eventCategory === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div
            style={{
                ...styles.page,
                background: 'linear-gradient(135deg, #eef4ff 0%, #f8fafc 55%, #ffffff 100%)'
            }}
        >
            <HomeHeader user={user} onLogout={onLogout} styles={styles} />
            <TabSwitcher user={user} showBookings={showBookings} bookings={bookings} onToggle={setShowBookings} styles={styles} />

            {loading ? (
                <p style={{ textAlign: 'center', marginTop: '40px' }}>Loading layout elements...</p>
            ) : showBookings ? (
                user.role === 'CLUB_ADMIN' ? (
                    <AdminRoster bookings={bookings} styles={styles} user={user} />
                ) : (
                    <BookingPassList bookings={bookings} styles={styles} handleCancelTicket={handleCancelTicket} />
                )
            ) : (
                <>
                    {user.role === 'CLUB_ADMIN' && (
                        <CreateEventForm
                            title={title}
                            description={description}
                            location={location}
                            dateTime={dateTime}
                            totalTickets={totalTickets}
                            category={category}
                            error={error}
                            categoriesList={categoriesList}
                            styles={styles}
                            setTitle={setTitle}
                            setDescription={setDescription}
                            setLocation={setLocation}
                            setDateTime={setDateTime}
                            setTotalTickets={setTotalTickets}
                            setCategory={setCategory}
                            handleCreateEvent={handleCreateEvent}
                        />
                    )}

                    <SearchFilters
                        searchTerm={searchTerm}
                        selectedCategory={selectedCategory}
                        categoriesList={categoriesList}
                        styles={styles}
                        setSearchTerm={setSearchTerm}
                        setSelectedCategory={setSelectedCategory}
                    />

                    <div style={styles.grid}>
                        {filteredEvents.length === 0 ? (
                            <p style={styles.empty}>No matching events found.</p>
                        ) : (
                            filteredEvents.map((ev) => (
                                <EventCard
                                    key={ev.id}
                                    ev={ev}
                                    user={user}
                                    bookings={bookings}
                                    handleRegister={handleRegister}
                                    handleLeaveWaitlist={handleLeaveWaitlist}
                                    handleDeleteEvent={handleDeleteEvent}
                                />
                            ))
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default Home;