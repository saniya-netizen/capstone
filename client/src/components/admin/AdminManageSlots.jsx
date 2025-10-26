import React, { useState, useEffect } from 'react';
import api from '../../api/api';
import { toast } from 'react-toastify';

export default function AdminManageSlots() {
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({ date: '', time: '', notes: '' });
  const [loading, setLoading] = useState(false);

  const loadSlots = async () => {
    try {
      const res = await api.get('/appointments');
      setSlots(res.data);
    } catch (err) {
      toast.error('Failed to load slots');
    }
  };

  useEffect(() => { loadSlots(); }, []);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const createSlot = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/appointments/slots', form);
      toast.success('Slot created');
      setForm({ date: '', time: '', notes: '' });
      loadSlots();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create slot');
    } finally {
      setLoading(false);
    }
  };

  const deleteSlot = async (id) => {
    if (!window.confirm('Delete this slot?')) return;
    try {
      await api.delete(`/appointments/${id}`);
      toast.success('Slot deleted');
      loadSlots();
    } catch (err) {
      toast.error('Failed to delete slot');
    }
  };

  return (
    <div className="container py-4">
      <h3>Manage Time Slots</h3>
      
      <div className="card mb-4">
        <div className="card-body">
          <h5>Create New Slot</h5>
          <form onSubmit={createSlot}>
            <div className="row">
              <div className="col-md-3">
                <input 
                  type="date" 
                  name="date" 
                  value={form.date} 
                  onChange={onChange} 
                  required 
                  className="form-control mb-2"
                  placeholder="Date"
                />
              </div>
              <div className="col-md-3">
                <input 
                  type="time" 
                  name="time" 
                  value={form.time} 
                  onChange={onChange} 
                  required 
                  className="form-control mb-2"
                  placeholder="Time"
                />
              </div>
              <div className="col-md-4">
                <input 
                  type="text" 
                  name="notes" 
                  value={form.notes} 
                  onChange={onChange} 
                  className="form-control mb-2"
                  placeholder="Notes (optional)"
                />
              </div>
              <div className="col-md-2">
                <button className="btn btn-success w-100" disabled={loading}>
                  {loading ? 'Creating...' : 'Add Slot'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <h5>All Slots</h5>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>User</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {slots.map(slot => (
              <tr key={slot._id}>
                <td>{slot.date}</td>
                <td>{slot.time}</td>
                <td>
                  <span className={`badge ${
                    slot.status === 'Available' ? 'bg-success' :
                    slot.status === 'Pending' ? 'bg-warning' :
                    slot.status === 'Approved' ? 'bg-primary' :
                    slot.status === 'Rejected' ? 'bg-danger' :
                    'bg-secondary'
                  }`}>
                    {slot.status}
                  </span>
                </td>
                <td>{slot.user?.name || '-'}</td>
                <td>{slot.notes || '-'}</td>
                <td>
                  <button 
                    className="btn btn-sm btn-danger" 
                    onClick={() => deleteSlot(slot._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
