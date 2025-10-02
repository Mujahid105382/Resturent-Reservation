import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './Pages/Home/Home';
import Menu from './Pages/Menu'; // Menu page
import NotFound from './Pages/NotFound/NotFound';
import Success from './Pages/Success/Success';
import './App.css';

const App = () => {
  return (
    <Router>
      {/* Routes */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<Menu />} /> {/* Menu route */}
        <Route path='/success' element={<Success />} />
        <Route path='*' element={<NotFound />} />
      </Routes>

      {/* Toaster for notifications */}
      <Toaster position="top-right" />
    </Router>
  );
};

export default App;
