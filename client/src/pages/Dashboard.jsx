import React, { useEffect, useState, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState({ date: '', time: '' });

  const loadSlots = async () => {
    setLoading(true);
    try {
      const res = await api.get('/appointments/slots');
      setSlots(res.data);
    } catch (err) {
      toast.error('Failed to load slots');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadSlots(); }, []);

  const bookSlot = async (id) => {
    try {
      await api.post(`/appointments/book/${id}`);
      toast.success('Booking request submitted - pending approval');
      loadSlots();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    }
  };

  const filteredSlots = slots.filter(slot => {
    if (filter.date && slot.date !== filter.date) return false;
    if (filter.time && slot.time !== filter.time) return false;
    return true;
  });

  return (
    <div className="container py-4">
      <h3>Available Appointment Slots</h3>
      <p className="text-muted">Hello {user?.name}, select a time slot to book your appointment</p>
      
      <div className="card mb-4">
        <div className="card-body">
          <h6>Filter Slots</h6>
          <div className="row">
            <div className="col-md-4">
              <input 
                type="date" 
                className="form-control" 
                value={filter.date}
                onChange={(e) => setFilter({ ...filter, date: e.target.value })}
                placeholder="Filter by date"
              />
            </div>
            <div className="col-md-4">
              <input 
                type="time" 
                className="form-control" 
                value={filter.time}
                onChange={(e) => setFilter({ ...filter, time: e.target.value })}
                placeholder="Filter by time"
              />
            </div>
            <div className="col-md-4">
              <button 
                className="btn btn-secondary w-100" 
                onClick={() => setFilter({ date: '', time: '' })}
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : filteredSlots.length === 0 ? (
        <div className="alert alert-info">
          No available slots found. {filter.date || filter.time ? 'Try adjusting filters.' : ''}
        </div>
      ) : (
        <div className="row">
          {filteredSlots.map(slot => (
            <div key={slot._id} className="col-md-4 mb-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">
                    <i className="bi bi-calendar-event me-2"></i>
                    {slot.date}
                  </h5>
                  <p className="card-text">
                    <i className="bi bi-clock me-2"></i>
                    <strong>{slot.time}</strong>
                  </p>
                  {slot.notes && (
                    <p className="card-text">
                      <small className="text-muted">{slot.notes}</small>
                    </p>
                  )}
                  <button 
                    className="btn btn-primary w-100" 
                    onClick={() => bookSlot(slot._id)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}