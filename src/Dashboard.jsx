import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return <div className="p-10 text-center">กรุณาล็อคอินก่อนเข้าหน้านี้</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full text-center">
        <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
          {user.email[0].toUpperCase()}
        </div>
        <h1 className="text-xl font-bold text-gray-800">ยินดีต้อนรับ</h1>
        <p className="text-gray-500 mt-2 mb-8">{user.email}</p>
        
        <button 
          onClick={handleLogout}
          className="w-full bg-red-50 text-red-600 font-semibold py-3 rounded-xl hover:bg-red-100 transition border border-red-100"
        >
          ออกจากระบบ
        </button>
      </div>
    </div>
  );
};

export default Dashboard;