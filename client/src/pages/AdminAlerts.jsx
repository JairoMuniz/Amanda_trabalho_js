import React, { useEffect, useState } from 'react';
import api from '../api';

export default function AdminAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [key, setKey] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    // no auto-fetch until key provided
  }, []);

  const fetchAlerts = async () => {
    setError(null);
    try {
      const res = await api.get('/admin/alerts', { headers: { 'x-admin-key': key } });
      setAlerts(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  const createAlert = async () => {
    setError(null);
    try {
      const res = await api.post('/admin/alerts', { type: 'manual', message: 'Manual alert', metadata: {} }, { headers: { 'x-admin-key': key } });
      // prepend
      setAlerts(prev => [res.data, ...prev]);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="card">
      <h2>Admin Alerts</h2>
      <p>Enter admin key to fetch alerts (ADMIN_KEY env on server).</p>
      <div style={{ marginBottom: 10 }}>
        <input placeholder="admin key" value={key} onChange={e => setKey(e.target.value)} />
        <button className="btn" onClick={fetchAlerts} style={{ marginLeft: 8 }}>Fetch</button>
        <button className="btn secondary" onClick={createAlert} style={{ marginLeft: 8 }}>Create test alert</button>
      </div>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <ul>
        {alerts.map(a => (
          <li key={a.id}><b>{a.type}</b> - {a.message} <small>({a.created_at})</small></li>
        ))}
      </ul>
    </div>
  );
}
