import React from 'react';
import UserCard from './UserCard';

const UserList = ({ users, searchTerm, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
        <p className="text-gray-600 text-lg">Loading users...</p>
      </div>
    );
  }

  if (users.length === 0 && searchTerm) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-gray-900 mb-2">No users found</h3>
        <p className="text-gray-600 text-center max-w-md">
          No users match your search for "{searchTerm}". Try adjusting your search terms or clear the search to see all users.
        </p>
      </div>
    );
  }

  const totalUsers = users.length;
  const hasSearch = searchTerm.trim() !== '';

  return (
    <div className="w-full">
      {/* Results info */}
      <div className="mb-6 text-center">
        <p className="text-gray-600">
          {hasSearch ? (
            <>Showing {totalUsers} user{totalUsers !== 1 ? 's' : ''} matching "{searchTerm}"</>
          ) : (
            <>Showing all {totalUsers} users</>
          )}
        </p>
      </div>

      {/* User grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      {/* Additional info for large result sets */}
      {totalUsers > 50 && (
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Showing {totalUsers} users. Consider refining your search for better performance.
          </p>
        </div>
      )}
    </div>
  );
};

export default UserList;
