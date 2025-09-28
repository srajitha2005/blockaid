import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Alert from './components/Alert';
import Home from './pages/Home';
import Donation from './pages/Donation';
import Scholarship from './pages/Scholarship';
import Transactions from './pages/Transactions';
import AdminDashboard from './pages/AdminDashboard';
import BeneficiaryDashboard from './pages/BeneficiaryDashboard';
import AboutUs from './pages/AboutUs';
import Priority from './pages/Priority';
import Chatbot from './components/Chatbot';

function App() {
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 5000);
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-white relative">
        <Navbar />
        {alert && (
          <Alert
            message={alert.message}
            type={alert.type}
            onClose={() => setAlert(null)}
          />
        )}

        <main className="pb-20"> {/* padding bottom for chatbot */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/donate" element={<Donation showAlert={showAlert} />} />
            <Route path="/scholarships" element={<Scholarship showAlert={showAlert} />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/admin" element={<AdminDashboard showAlert={showAlert} />} />
            <Route path="/beneficiary" element={<BeneficiaryDashboard />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/priority" element={<Priority />} />
          </Routes>
        </main>

        {/* Chatbot always visible, floating at bottom-right */}
        {/* Chatbot always visible, bottom-right */}
<div className="fixed bottom-4 right-4 z-50">
  <Chatbot />
</div>


        <Footer />
      </div>
    </Router>
  );
}

export default App;
