import React, {useState} from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export default function App(){
  const [vehicle, setVehicle] = useState('');
  const [type, setType] = useState('fuel');
  const [amount, setAmount] = useState(5);
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [status, setStatus] = useState('');

  async function submit(e){
    e.preventDefault();
    setStatus('Sending request...');
    const payload = { vehicle, type, amount: Number(amount), latitude: parseFloat(lat||0), longitude: parseFloat(lng||0), note: '' };
    try {
      const res = await fetch(API + '/request-fuel', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      if(!res.ok) throw new Error('Request failed');
      const json = await res.json();
      setStatus('Request sent. Request ID: ' + json.id);
    } catch (err) {
      setStatus('Error: ' + err.message);
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <h1>FuelGo</h1>
        <p>Emergency fuel & roadside support — order up to nearest petrol bunk.</p>
      </header>

      <main className="card">
        <form onSubmit={submit}>
          <label>Vehicle</label>
          <input value={vehicle} onChange={e=>setVehicle(e.target.value)} placeholder="e.g. Car - Maruti Swift" required/>

          <label>Service</label>
          <select value={type} onChange={e=>setType(e.target.value)}>
            <option value="fuel">Fuel</option>
            <option value="diesel">Diesel</option>
            <option value="puncture">Puncture</option>
            <option value="battery">Battery</option>
          </select>

          <label>Amount (liters)</label>
          <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} min="1" max="100"/>

          <label>Latitude</label>
          <input value={lat} onChange={e=>setLat(e.target.value)} placeholder="optional"/>

          <label>Longitude</label>
          <input value={lng} onChange={e=>setLng(e.target.value)} placeholder="optional"/>

          <button type="submit" className="btn">Request Support</button>
        </form>

        <div className="status">{status}</div>
      </main>

      <footer className="footer">Built with ❤️ — FuelGo Prototype</footer>
    </div>
  );
}
