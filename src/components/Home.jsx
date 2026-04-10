import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import NewHuntButton from './NewApplicationBtn';
import ApplicationList from './ApplicationList';


const Home = ({onProfileClick}) => {
  const { user } = useAuth();
  
  // Mock data to visualize the list before the API is connected
  const [applications, setApplications] = useState([
    { id: 1, company: 'Google', role: 'Frontend Engineer', status: 'Interview' },
    { id: 2, company: 'Meta', role: 'Product Designer', status: 'Applied' },
    { id: 3, company: 'Amazon', role: 'Software Engineer', status: 'Rejected' },
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black text-indigo-600 tracking-tighter">
            JOB<span className="text-gray-900">SYNC</span>
          </h1>
          
          <div className="flex items-center gap-4">
            {/* Link to Dashboard (using user photo) */}
            <button className="flex items-center gap-2 group" onClick={onProfileClick}>
              <span className="hidden sm:block text-sm font-semibold text-gray-600 group-hover:text-indigo-600 transition-colors">
                {user?.name?.split(' ')[0]}'s Profile
              </span>
              <img 
                src={user?.picture} 
                className="w-9 h-9 rounded-full border-2 border-transparent group-hover:border-indigo-500 transition-all" 
                alt="Profile" 
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
              Active Hunt
            </h2>
            <p className="text-gray-500 mt-2 font-medium">
              You are currently tracking <span className="text-indigo-600 font-bold">{applications.length}</span> active applications.
            </p>
          </div>

          {/* New Hunt / Add App Buttons */}
          <div className="flex gap-3">
             <NewHuntButton />
          </div>
        </div>

        {/* Application List Component */}
        <div className="w-full">
          <ApplicationList apps={applications} />
        </div>

      </main>
    </div>
  );
};

export default Home;