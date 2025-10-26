import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

export default function AdminDashboard() {
  const [appts, setAppts] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });
  const [loading, setLoading] = useState(true);

  const loadAppointments = async () => {
    try {
      const res = await api.get('/appointments');
      setAppts(res.data);
      
      // Calculate stats
      const total = res.data.length;
      const pending = res.data.filter(a => a.status === 'Pending').length;
      const approved = res.data.filter(a => a.status === 'Approved').length;
      const rejected = res.data.filter(a => a.status === 'Rejected').length;
      setStats({ total, pending, approved, rejected });
    } catch (err) {
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAppointments(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/appointments/${id}/status`, { status });
      toast.success(`Appointment ${status.toLowerCase()}`);
      loadAppointments();
    } catch (err) {
      toast.error('Update failed');
    }
  };

  if (loading) {
    return (
      <div className="container py-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h3>Admin Dashboard</h3>
      <p className="text-muted">Manage all appointments and approvals</p>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body text-center">
              <h2>{stats.total}</h2>
              <p className="mb-0">Total Appointments</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-dark">
            <div className="card-body text-center">
              <h2>{stats.pending}</h2>
              <p className="mb-0">Pending</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body text-center">
              <h2>{stats.approved}</h2>
              <p className="mb-0">Approved</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-danger text-white">
            <div className="card-body text-center">
              <h2>{stats.rejected}</h2>
              <p className="mb-0">Rejected</p>
            </div>
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">All Appointments</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>User</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appts.map(appt => (
                  <tr key={appt._id}>
                    <td>{appt.date}</td>
                    <td>{appt.time}</td>
                    <td>
                      {appt.user ? (
                        <div>
                          <strong>{appt.user.name}</strong>
                          <br />
                          <small className="text-muted">{appt.user.email}</small>
                        </div>
                      ) : (
                        <span className="text-muted">No user</span>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${
                        appt.status === 'Available' ? 'bg-success' :
                        appt.status === 'Pending' ? 'bg-warning' :
                        appt.status === 'Approved' ? 'bg-primary' :
                        appt.status === 'Rejected' ? 'bg-danger' :
                        'bg-secondary'
                      }`}>
                        {appt.status}
                      </span>
                    </td>
                    <td>
                      {appt.status === 'Pending' && (
                        <div className="btn-group" role="group">
                          <button 
                            className="btn btn-sm btn-success" 
                            onClick={() => updateStatus(appt._id, 'Approved')}
                          >
                            Approve
                          </button>
                          <button 
                            className="btn btn-sm btn-danger" 
                            onClick={() => updateStatus(appt._id, 'Rejected')}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {appt.status !== 'Pending' && (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {appts.length === 0 && (
            <div className="alert alert-info mb-0">
              No appointments yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
