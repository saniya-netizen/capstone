const app = require('./app');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI;

// Connect to MongoDB Atlas
mongoose.connect(MONGODB_URI)
.then(() => {
    console.log('✅ MongoDB Atlas connected successfully');
    app.listen(PORT, () => {
        console.log(`✅ Server running on http://localhost:${PORT}`);
        console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
    });
})
.catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    console.error('💡 Make sure your MONGODB_URI is set correctly in .env file');
    process.exit(1);
});
