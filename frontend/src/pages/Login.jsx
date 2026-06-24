import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../services/api';

const Login = ({ onLoginSuccess }) => {
    const [isSignUp, setIsSignUp] = useState(false); // Controls view toggle
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('STUDENT'); // Default role dropdown value
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        try {
            if (isSignUp) {
                // SIGN UP FLOW
                await registerUser({ name, email, password, role });
                setSuccessMessage('Account created successfully! Please login.');
                setIsSignUp(false); // Switch back to sign-in view automatically
                setName('');
                setPassword('');
            } else {
                // SIGN IN FLOW
                const response = await loginUser({ email, password });
                onLoginSuccess(response.data);
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred. Please try again.');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>
                    🏫 {isSignUp ? 'Create Campus Account' : 'Campus Portal Login'}
                </h2>
                
                {error && <div style={styles.error}>{error}</div>}
                {successMessage && <div style={styles.success}>{successMessage}</div>}
                
                <form onSubmit={handleSubmit} style={styles.form}>
                    {isSignUp && (
                        <>
                            <label style={styles.label}>Full Name</label>
                            <input 
                                type="text" 
                                value={name} 
                                onChange={(e) => setName(e.target.value)} 
                                required 
                                style={styles.input}
                                placeholder="John Doe"
                            />

                            <label style={styles.label}>Account Role Type</label>
                            <select 
                                value={role} 
                                onChange={(e) => setRole(e.target.value)} 
                                style={styles.input}
                            >
                                <option value="STUDENT">Student (Register & Participate)</option>
                                <option value="CLUB_ADMIN">Club Administrator (Manage Events)</option>
                            </select>
                        </>
                    )}

                    <label style={styles.label}>Email Address</label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        style={styles.input}
                        placeholder="yourname@campus.edu"
                    />

                    <label style={styles.label}>Password</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        style={styles.input}
                        placeholder="••••••••"
                    />

                    <button type="submit" style={styles.button}>
                        {isSignUp ? 'Sign Up & Register' : 'Sign In'}
                    </button>
                </form>

                <p style={styles.toggleText}>
                    {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                    <span 
                        onClick={() => { setIsSignUp(!isSignUp); setError(''); }} 
                        style={styles.toggleLink}
                    >
                        {isSignUp ? 'Login Here' : 'Create an Account'}
                    </span>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f5f7fb' },
    card: { padding: '40px', borderRadius: '12px', backgroundColor: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', width: '100%', maxWidth: '420px' },
    title: { marginBottom: '24px', color: '#333', fontFamily: 'Arial, sans-serif', textAlign: 'center' },
    form: { display: 'flex', flexDirection: 'column' },
    label: { marginBottom: '6px', fontWeight: 'bold', color: '#666', fontSize: '14px' },
    input: { padding: '12px', marginBottom: '20px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '16px', fontFamily: 'inherit' },
    button: { padding: '12px', borderRadius: '6px', border: 'none', backgroundColor: '#007bff', color: '#fff', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' },
    error: { padding: '10px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '6px', marginBottom: '15px', fontSize: '14px', textAlign: 'center' },
    success: { padding: '10px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '6px', marginBottom: '15px', fontSize: '14px', textAlign: 'center' },
    toggleText: { marginTop: '20px', textAlign: 'center', color: '#666', fontSize: '14px' },
    toggleLink: { color: '#007bff', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }
};

export default Login;