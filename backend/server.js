const app = require("./app");
const dotenv = require("dotenv");
const path = require('path');
const connectDB = require("./connection/mongodb");

// Load environment variables before anything else
const envPath = path.join(__dirname, 'config.env');
console.log(`Loading environment variables from: ${envPath}`);

dotenv.config({ path: envPath });

// Log environment variables for debugging
console.log('Environment Variables:');
console.log(`NODE_ENV: ${process.env.NODE_ENV}`);
console.log(`PORT: ${process.env.PORT}`);
console.log(`MONGO_URI: ${process.env.MONGO_URI ? '***' : 'Not set'}`);

// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 5500;
const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold);
  console.log(`API Base URL: http://localhost:${PORT}/api`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`.red);
  // Close server & exit process
  server.close(() => process.exit(1));
});
