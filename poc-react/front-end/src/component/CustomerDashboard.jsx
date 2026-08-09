import React, { useState } from 'react';
import { submitTransaction } from '../services/api';

export const CustomerDashboard = ({ authData, onLogout }) => {
    const [cardNumber, setCardNumber] = useState('4111222233334444');
    const [pin, setPin] = useState('1234');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('withdraw');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);

        try {
            const response = await submitTransaction({
                cardNumber,
                pin,
                amount: parseFloat(amount),
                type
            }, authData.token);
            setResult({ success: true, data: response.data });
        } catch (err) {
            setResult({ 
                success: false, 
                data: err.response ? err.response.data : { reason: 'System Network Error' } 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '30px auto', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Customer Portal (User: {authData.username})</h3>
                <button onClick={onLogout} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
            </div>
            <hr style={{ margin: '15px 0' }} />
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                    <label style={{ fontWeight: 'bold' }}>Card Number:</label>
                    <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' }} />
                </div>
                <div>
                    <label style={{ fontWeight: 'bold' }}>PIN (4-digits):</label>
                    <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} required style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' }} />
                </div>
                <div>
                    <label style={{ fontWeight: 'bold' }}>Amount ($):</label>
                    <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' }} />
                </div>
                <div>
                    <label style={{ fontWeight: 'bold' }}>Transaction Type:</label>
                    <select value={type} onChange={(e) => setType(e.target.value)} style={{ width: '100%', padding: '8px', marginTop: '4px', boxSizing: 'border-box' }}>
                        <option value="withdraw">Withdraw</option>
                        <option value="topup">Top-Up</option>
                    </select>
                </div>
                <button type="submit" disabled={loading} style={{ padding: '10px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                    {loading ? 'Processing via Gateway...' : 'Submit Transaction'}
                </button>
            </form>

            {result && (
                <div style={{ marginTop: '20px', padding: '12px', backgroundColor: result.success ? '#d4edda' : '#f8d7da', borderRadius: '4px' }}>
                    <h4>Status: {result.success ? 'SUCCESS' : 'DECLINED'}</h4>
                    <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{JSON.stringify(result.data, null, 2)}</pre>
                </div>
            )}
        </div>
    );
};