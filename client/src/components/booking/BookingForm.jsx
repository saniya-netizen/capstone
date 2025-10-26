import React, { useState, useEffect } from 'react';
import bookingService from '../../services/bookingService';

const BookingForm = () => {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [availableSlots, setAvailableSlots] = useState([]);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (date) {
            fetchAvailableSlots(date);
        }
    }, [date]);

    const fetchAvailableSlots = async (selectedDate) => {
        try {
            const slots = await bookingService.getAvailableSlots(selectedDate);
            setAvailableSlots(slots);
        } catch (err) {
            setError('Failed to fetch available slots.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await bookingService.bookAppointment({ date, time });
            setSuccess('Appointment booked successfully!');
            setError('');
            setDate('');
            setTime('');
            setAvailableSlots([]);
        } catch (err) {
            setError('Failed to book appointment.');
            setSuccess('');
        }
    };

    return (
        <div className="booking-form">
            <h2>Book an Appointment</h2>
            {error && <p className="error">{error}</p>}
            {success && <p className="success">{success}</p>}
            <form onSubmit={handleSubmit}>
                <label>
                    Date:
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </label>
                <label>
                    Time:
                    <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                    >
                        <option value="">Select a time</option>
                        {availableSlots.map((slot) => (
                            <option key={slot} value={slot}>
                                {slot}
                            </option>
                        ))}
                    </select>
                </label>
                <button type="submit">Book Appointment</button>
            </form>
        </div>
    );
};

export default BookingForm;