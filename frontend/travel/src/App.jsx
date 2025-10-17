import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedDestinations from './components/FeaturedDestinations';
import CustomerFeedback from './components/CustomerFeedback';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DestinationDetails from './components/DestinationDetails';
import BookingForm from './components/BookingForm';
import Login from './components/Login';
import Register from './components/Register';
import './App.css';

function App() {
  return (
    <Router>
      <div id="app">
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <FeaturedDestinations />
              <CustomerFeedback />
              <About />
              <Contact />
            </>
          } />
          <Route path="/destinations/:destination" element={<DestinationDetails />} />
          <Route path="/booking/:destination" element={<BookingForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        <Footer />
      </div>
      <ToastContainer />
    </Router>
  );
}

export default App;



