import React, { useState } from 'react';
import { loginUser } from '../services/api';

export const LoginForm = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('vishwa');
    const [password, setPassword] = useState('password123');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await loginUser({ username, password });
            const token = response.data.token;
            
            // Decode payload to determine role
            const payloadBase64 = token.split('.')[1];
            const decodedPayload = JSON.parse(atob(payloadBase64));
            
            onLoginSuccess({
                token,
                username: decodedPayload.sub,
                role: decodedPayload.role
            });
        } catch (err) {
            setError('Invalid username or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '380px', margin: '50px auto', padding: '24px', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Banking System Portal</h3>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                    <label style={{ fontWeight: 'bold', fontSize: '14px' }}>Username</label>
                    <input 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required 
                        style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                </div>
                <div>
                    <label style={{ fontWeight: 'bold', fontSize: '14px' }}>Password</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                </div>
                <button 
                    type="submit" 
                    disabled={loading} 
                    style={{ padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                    {loading ? 'Authenticating...' : 'Login'}
                </button>
            </form>
            {error && <p style={{ color: 'red', marginTop: '12px', textAlign: 'center' }}>{error}</p>}
            <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px', fontSize: '12px', color: '#555' }}>
                <p style={{ margin: '2px 0' }}><strong>Customer:</strong> vishwa / password123</p>
                <p style={{ margin: '2px 0' }}><strong>Admin:</strong> admin / admin123</p>
            </div>
        </div>
    );
};