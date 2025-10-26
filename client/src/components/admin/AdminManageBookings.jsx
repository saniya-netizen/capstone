import React, { useEffect, useState } from 'react';
import { getAllBookings, updateBookingStatus } from '../../services/bookingService';

const AdminManageBookings = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const fetchBookings = async () => {
            const data = await getAllBookings();
            setBookings(data);
        };
        fetchBookings();
    }, []);

    const handleStatusChange = async (bookingId, newStatus) => {
        await updateBookingStatus(bookingId, newStatus);
        setBookings(bookings.map(booking => 
            booking._id === bookingId ? { ...booking, status: newStatus } : booking
        ));
    };

    return (
        <div>
            <h2>Manage Bookings</h2>
            <table>
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map(booking => (
                        <tr key={booking._id}>
                            <td>{booking.userId}</td>
                            <td>{booking.date}</td>
                            <td>{booking.time}</td>
                            <td>{booking.status}</td>
                            <td>
                                <button onClick={() => handleStatusChange(booking._id, 'confirmed')}>Confirm</button>
                                <button onClick={() => handleStatusChange(booking._id, 'canceled')}>Cancel</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminManageBookings;