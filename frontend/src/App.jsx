import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./Pages/Home/Home";
import Menu from "./Pages/Menu";
import NotFound from "./Pages/NotFound/NotFound";
import Success from "./Pages/Success/Success";
import Login from "./Pages/Auth/Login"; // ✅ Correct login/signup page

import "./App.css";

// ✅ PrivateRoute wrapper
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // check if logged in
  return token ? children : <Navigate to="/auth" replace />;
};

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Login/Signup Route */}
        <Route path="/auth" element={<Login />} />

        {/* Protected Routes (require login) */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/menu"
          element={
            <PrivateRoute>
              <Menu />
            </PrivateRoute>
          }
        />
        <Route
          path="/success"
          element={
            <PrivateRoute>
              <Success />
            </PrivateRoute>
          }
        />

        {/* Catch-all for invalid URLs */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Toaster position="top-right" />
    </Router>
  );
};

export default App;
