import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import { toast } from 'react-toastify';

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadBookings = async () => {
        try {
            const res = await api.get('/appointments');
            setBookings(res.data);
        } catch (err) {
            toast.error('Failed to load bookings');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBookings();
    }, []);

    const cancelBooking = async (id) => {
        if (!window.confirm('Cancel this appointment?')) return;
        try {
            await api.delete(`/appointments/${id}`);
            toast.success('Appointment cancelled');
            loadBookings();
        } catch (err) {
            toast.error('Failed to cancel appointment');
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
            <h2 className="mb-4">
                <i className="bi bi-calendar-check me-2"></i>
                My Appointments
            </h2>

            {bookings.length === 0 ? (
                <div className="alert alert-info">
                    <i className="bi bi-info-circle me-2"></i>
                    You haven't booked any appointments yet. Visit the Dashboard to book one!
                </div>
            ) : (
                <div className="row">
                    {bookings.map((booking) => (
                        <div key={booking._id} className="col-md-6 col-lg-4 mb-4">
                            <div className={`card h-100 shadow-sm border-${
                                booking.status === 'Approved' ? 'success' :
                                booking.status === 'Pending' ? 'warning' :
                                booking.status === 'Rejected' ? 'danger' :
                                'secondary'
                            }`}>
                                <div className={`card-header bg-${
                                    booking.status === 'Approved' ? 'success' :
                                    booking.status === 'Pending' ? 'warning' :
                                    booking.status === 'Rejected' ? 'danger' :
                                    'secondary'
                                } text-white`}>
                                    <span className="badge bg-light text-dark float-end">
                                        {booking.status}
                                    </span>
                                    <h6 className="mb-0">Appointment Details</h6>
                                </div>
                                <div className="card-body">
                                    <p className="card-text mb-2">
                                        <i className="bi bi-calendar3 me-2"></i>
                                        <strong>Date:</strong> {booking.date}
                                    </p>
                                    <p className="card-text mb-2">
                                        <i className="bi bi-clock me-2"></i>
                                        <strong>Time:</strong> {booking.time}
                                    </p>
                                    {booking.notes && (
                                        <p className="card-text mb-2">
                                            <i className="bi bi-sticky me-2"></i>
                                            <strong>Notes:</strong> {booking.notes}
                                        </p>
                                    )}
                                    <hr />
                                    {booking.status === 'Pending' && (
                                        <p className="text-muted small mb-3">
                                            <i className="bi bi-hourglass-split me-1"></i>
                                            Waiting for admin approval
                                        </p>
                                    )}
                                    {booking.status === 'Approved' && (
                                        <p className="text-success small mb-3">
                                            <i className="bi bi-check-circle me-1"></i>
                                            Your appointment is confirmed!
                                        </p>
                                    )}
                                    {booking.status === 'Rejected' && (
                                        <p className="text-danger small mb-3">
                                            <i className="bi bi-x-circle me-1"></i>
                                            This appointment was not approved
                                        </p>
                                    )}
                                    {booking.status === 'Cancelled' && (
                                        <p className="text-secondary small mb-3">
                                            <i className="bi bi-slash-circle me-1"></i>
                                            This appointment was cancelled
                                        </p>
                                    )}
                                    {(booking.status === 'Pending' || booking.status === 'Approved') && (
                                        <button 
                                            className="btn btn-sm btn-danger w-100"
                                            onClick={() => cancelBooking(booking._id)}
                                        >
                                            <i className="bi bi-x-circle me-1"></i>
                                            Cancel Appointment
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookingList;