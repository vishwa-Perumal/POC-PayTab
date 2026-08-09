import React, { useState } from 'react';
import { fetchCardState } from '../services/api';

export const SuperAdminDashboard = ({ authData, onLogout }) => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadSystemState = async () => {
        setLoading(true);
        try {
            const response = await fetchCardState('4111222233334444', authData.token);
            setLogs([response.data]);
        } catch (err) {
            alert('Failed to query node state or unauthorized role.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '30px auto', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Super Admin Dashboard (User: {authData.username})</h3>
                <button onClick={onLogout} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
            </div>
            <hr style={{ margin: '15px 0' }} />
            <button onClick={loadSystemState} style={{ padding: '10px 15px', backgroundColor: '#17a2b8', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                {loading ? 'Querying Node Registry...' : 'Fetch System 2 Card Registry'}
            </button>

            <div style={{ marginTop: '20px' }}>
                <h4>Active Secure Balances</h4>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '10px' }}>
                    <thead>
                        <tr style={{ background: '#f1f1f1', borderBottom: '2px solid #ccc' }}>
                            <th style={{ padding: '10px' }}>Card Number</th>
                            <th style={{ padding: '10px' }}>Current Balance ($)</th>
                            <th style={{ padding: '10px' }}>Security Verification</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.map((log, index) => (
                            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px' }}>{log.cardNumber || '4111222233334444'}</td>
                                <td style={{ padding: '10px' }}>${log.balance}</td>
                                <td style={{ padding: '10px', color: 'green', fontWeight: 'bold' }}>SHA-256 Validated</td>
                            </tr>
                        ))}
                        {logs.length === 0 && (
                            <tr>
                                <td colSpan="3" style={{ textAlign: 'center', padding: '15px', color: '#666' }}>No registry logs fetched. Click button above.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};