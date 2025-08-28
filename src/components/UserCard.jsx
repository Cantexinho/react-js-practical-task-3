import React from 'react';

const UserCard = React.memo(({ user }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-200">
      <div className="flex items-start space-x-4">
        {/* Avatar placeholder */}
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
          {user.name.charAt(0).toUpperCase()}
        </div>
        
        <div className="flex-1 min-w-0">
          {/* User name */}
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {user.name}
          </h3>
          
          {/* Email */}
          <p className="text-sm text-gray-600 mt-1 truncate">
            <span className="inline-flex items-center">
              <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
              </svg>
              {user.email}
            </span>
          </p>
          
          {/* City */}
          <p className="text-sm text-gray-500 mt-2">
            <span className="inline-flex items-center">
              <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {user.city}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
});

// Set display name for debugging purposes
UserCard.displayName = 'UserCard';

export default UserCard;
