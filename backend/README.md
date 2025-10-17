# Travel Backend API

A Node.js/Express backend for a travel website with authentication, booking, and destination management.

## 🚀 Features

- **User Authentication**: Register and login with JWT tokens
- **Input Validation**: Comprehensive validation for all auth endpoints
- **CORS Support**: Configured for multiple development environments
- **Request Logging**: Built-in request logging for debugging
- **Health Check**: API health monitoring endpoint
- **MongoDB Integration**: User data storage with Mongoose

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or provide connection string)
- npm or yarn

## 🛠️ Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Setup:**
   - Copy `.env` file and update values as needed
   - Ensure MongoDB is running locally or update `MONGO_URI`

3. **Start the server:**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/health` - Health check

### Request/Response Examples

#### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

#### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

## 🐛 Recent Fixes Applied

### CORS Issues Fixed
- ✅ Updated CORS configuration to support multiple localhost ports
- ✅ Added support for common development ports (3000, 3001, 5173, 5174, 5180, 8080)
- ✅ Added credentials support for authenticated requests

### Authentication Issues Fixed
- ✅ Added comprehensive input validation for register/login
- ✅ Added email format validation
- ✅ Added password length requirements (minimum 6 characters)
- ✅ Added name validation (minimum 2 characters)
- ✅ Improved error messages for better debugging
- ✅ Added user data in response (id, name, email)

### Server Improvements
- ✅ Added request logging middleware
- ✅ Added health check endpoint (`/api/health`)
- ✅ Improved MongoDB connection with better error handling
- ✅ Removed deprecated MongoDB connection options
- ✅ Added environment variable fallbacks

### Security Enhancements
- ✅ Added JWT_SECRET environment variable
- ✅ Input sanitization (trim, lowercase email)
- ✅ Better error handling without exposing sensitive information

## 🧪 Testing

Run the authentication tests:
```bash
node test-auth.js
```

This will test:
- Health endpoint
- User registration
- User login
- Invalid login attempts

## 📁 Project Structure

```
backend/
├── controllers/
│   ├── authController.js      # Authentication logic
│   ├── bookingController.js   # Booking management
│   └── destinationController.js # Destination management
├── models/
│   ├── User.js               # User schema
│   ├── Booking.js            # Booking schema
│   └── Destination.js        # Destination schema
├── routes/
│   ├── auth.js              # Auth routes
│   ├── bookings.js          # Booking routes
│   └── destinations.js      # Destination routes
├── middleware/
│   └── auth.js              # Authentication middleware
├── server.js                # Main server file
├── test-auth.js            # Authentication tests
├── .env                    # Environment variables
└── package.json            # Dependencies
```

## 🔒 Environment Variables

Create a `.env` file in the root directory:

```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-123456789
MONGO_URI=mongodb://localhost:27017/travel-db
PORT=5000
NODE_ENV=development
```

## 🚨 Common Issues & Solutions

### CORS Errors
- Make sure your frontend is running on one of the allowed ports
- Check that your frontend URL matches the allowed origins in server.js

### MongoDB Connection Issues
- Ensure MongoDB is running locally
- Update MONGO_URI in .env file if using cloud MongoDB
- Check MongoDB connection logs in console

### JWT Token Issues
- Verify JWT_SECRET is set in .env file
- Check token expiration (currently set to 1 hour)

### Validation Errors
- Ensure all required fields are provided
- Check email format is valid
- Password must be at least 6 characters
- Name must be at least 2 characters

## 📞 Support

If you encounter any issues:
1. Check the console logs for detailed error messages
2. Run the test script: `node test-auth.js`
3. Verify your environment variables are set correctly
4. Ensure MongoDB is running and accessible
