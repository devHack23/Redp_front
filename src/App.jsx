import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import AuthContextProvider from './Context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import HotelPage from './pages/HotelPage';
import HotelDetailePage from './pages/HotelDetailePage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';

function App() {
  return (
    <AuthContextProvider>
        <div>
          <div className="flex pt-16">
            <main className="flex-1 p-6">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route element={<ProtectedRoute isManager={true} />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/hotels" element={<HotelPage />} />
                  <Route path="/hotels/:id" element={<HotelDetailePage />} />
                </Route>
                
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
          </div>
        </div>
     </AuthContextProvider>
  );
}
export default App;


