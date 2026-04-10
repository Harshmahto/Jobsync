import React from 'react'
import { useAuth } from '../hooks/useAuth'

const Dashboard = ({ onHomeClick }) => {
  const { user, handleLogout } = useAuth();
  
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600 tracking-tight">JobSync</h1>
        
        <div className="flex items-center gap-6">
          {/* Home Button */}
          <button 
            onClick={onHomeClick}
            className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Home
          </button>

          <button 
            onClick={handleLogout}
            className="text-sm font-semibold text-gray-400 hover:text-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto mt-12 px-4 pb-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col items-center text-center">
          
          <div className="relative">
            <img 
              src={user.picture} 
              alt="Profile" 
              className="w-24 h-24 rounded-full border-4 border-white shadow-md"
            />
            <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-gray-900">{user.name}</h2>
          <p className="text-gray-500 font-medium">{user.email}</p>
          
          <div className="mt-3 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded-full">
            Free Plan
          </div>

          <hr className="w-full my-8 border-gray-100" />

          <div className="w-full text-left">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Your Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-3xl font-black text-indigo-600">0</p>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-tight">Applications</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-3xl font-black text-gray-900">Active</p>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-tight">Drive Status</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard