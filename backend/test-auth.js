const axios = require('axios');

const BASE_URL = 'http://localhost:5002/api';

async function testAuth() {
  try {
    console.log('🧪 Testing Authentication Endpoints...\n');

    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check:', healthResponse.data);

    console.log('\n2. Testing user registration...');
    const registerData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'testpass123'
    };

    try {
      const registerResponse = await axios.post(`${BASE_URL}/auth/register`, registerData);
      console.log('✅ Registration successful:', registerResponse.data);
    } catch (error) {
      if (error.response && error.response.status === 400) {
        console.log('ℹ️  User already exists or validation error:', error.response.data.msg);
      } else {
        console.log('❌ Registration failed:', error.response?.data || error.message);
      }
    }


    console.log('\n3. Testing user login...');
    const loginData = {
      email: 'test@example.com',
      password: 'testpass123'
    };

    try {
      const loginResponse = await axios.post(`${BASE_URL}/auth/login`, loginData);
      console.log('✅ Login successful:', loginResponse.data);
    } catch (error) {
      console.log('❌ Login failed:', error.response?.data || error.message);
    }

    
    console.log('\n4. Testing invalid login...');
    const invalidLoginData = {
      email: 'test@example.com',
      password: 'wrongpassword'
    };

    try {
      await axios.post(`${BASE_URL}/auth/login`, invalidLoginData);
      console.log('❌ This should have failed!');
    } catch (error) {
      if (error.response && error.response.status === 400) {
        console.log('✅ Invalid login correctly rejected:', error.response.data.msg);
      } else {
        console.log('❌ Unexpected error:', error.response?.data || error.message);
      }
    }

    console.log('\n🎉 Authentication tests completed!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n💡 Make sure the server is running with: npm run dev');
  }
}


testAuth();
