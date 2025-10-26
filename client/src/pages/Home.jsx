import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h1 className="display-4 fw-bold mb-4">
            Welcome to Appointment Booking
          </h1>
          <p className="lead mb-4">
            Book your appointments easily and manage them efficiently. 
            Our platform makes scheduling simple and hassle-free.
          </p>
          
          {!user ? (
            <div className="d-flex gap-3">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline-primary btn-lg">
                Login
              </Link>
            </div>
          ) : (
            <div className="d-flex gap-3">
              <Link to="/dashboard" className="btn btn-primary btn-lg">
                View Available Slots
              </Link>
              <Link to="/my" className="btn btn-outline-primary btn-lg">
                My Appointments
              </Link>
            </div>
          )}
        </div>
        
        <div className="col-lg-6">
          <div className="card shadow">
            <div className="card-body p-4">
              <h3 className="card-title mb-4">Features</h3>
              <ul className="list-unstyled">
                <li className="mb-3">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <strong>Easy Booking:</strong> View and book available time slots
                </li>
                <li className="mb-3">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <strong>Manage Appointments:</strong> Track, cancel, or update your bookings
                </li>
                <li className="mb-3">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <strong>Secure Authentication:</strong> Your data is protected with JWT
                </li>
                <li className="mb-3">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <strong>Real-time Updates:</strong> Get instant notifications on booking status
                </li>
                {user?.role === 'admin' && (
                  <li className="mb-3">
                    <i className="bi bi-check-circle-fill text-primary me-2"></i>
                    <strong>Admin Control:</strong> Manage users, slots, and approvals
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row mt-5">
        <div className="col-md-4 mb-4">
          <div className="card h-100 text-center">
            <div className="card-body">
              <div className="display-1 text-primary mb-3">1</div>
              <h5 className="card-title">Register</h5>
              <p className="card-text">Create your account in seconds</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 text-center">
            <div className="card-body">
              <div className="display-1 text-primary mb-3">2</div>
              <h5 className="card-title">Choose Slot</h5>
              <p className="card-text">Browse and select available time slots</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 text-center">
            <div className="card-body">
              <div className="display-1 text-primary mb-3">3</div>
              <h5 className="card-title">Get Confirmed</h5>
              <p className="card-text">Receive approval and attend your appointment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;