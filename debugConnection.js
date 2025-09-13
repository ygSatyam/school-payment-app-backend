require('dotenv').config();
console.log('Environment variables loaded:');
console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Present' : 'Missing');
console.log('PORT:', process.env.PORT);

// Check if MONGODB_URI contains the wrong cluster name
if (process.env.MONGODB_URI && process.env.MONGODB_URI.includes('clusterName')) {
  console.error('❌ ERROR: Your connection string still contains "clusterName"');
  console.error('Please update your .env file with the correct cluster name');
}

// Test the connection string format
const testConnectionString = 'mongodb+srv://satyamyadav200411_db_user:testpassword@cluster0.f18brq1.mongodb.net/school_payments?retryWrites=true&w=majority&appName=Cluster0';
console.log('Example correct format:', testConnectionString);