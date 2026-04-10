import React from 'react'

const ApplicationList = ({ apps }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {apps.map((app) => (
        <div key={app.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-bold text-gray-900">{app.company}</h3>
            {/* Temporary Status Badge */}
            <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">
              {app.status}
            </span>
          </div>
          <p className="text-gray-500 text-sm font-medium">{app.role}</p>
          
          <div className="mt-6 pt-4 border-t border-gray-50 flex justify-end">
            <button className="text-xs font-bold text-indigo-600 hover:underline">
              View Details →
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ApplicationList