const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

const validatePassword = (password) => {
    return password.length >= 6;
};

const validateBookingDate = (date) => {
    const today = new Date();
    const bookingDate = new Date(date);
    return bookingDate >= today;
};

const validateBookingTime = (time) => {
    const re = /^([01]\d|2[0-3]):([0-5]\d)$/;
    return re.test(String(time));
};

export { validateEmail, validatePassword, validateBookingDate, validateBookingTime };