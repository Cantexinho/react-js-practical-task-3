import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange, onClearSearch, isLoading }) => {
  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="relative">
        {/* Search input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg 
              className="h-5 w-5 text-gray-400" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
              />
            </svg>
          </div>
          
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search users by name..."
            disabled={isLoading}
            className={`
              block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              placeholder-gray-500 text-gray-900
              transition-colors duration-200
              ${isLoading ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
            `}
          />
          
          {/* Clear button */}
          {searchTerm && !isLoading && (
            <button
              onClick={onClearSearch}
              className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-gray-600 transition-colors duration-200"
              title="Clear search"
            >
              <svg 
                className="h-5 w-5 text-gray-400 hover:text-gray-600" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              </svg>
            </button>
          )}
          
          {/* Loading indicator */}
          {isLoading && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
            </div>
          )}
        </div>
      </div>
      
      {/* Search info */}
      <div className="mt-2 text-sm text-gray-500 text-center">
        {searchTerm ? (
          <span>Searching for "{searchTerm}"</span>
        ) : (
          <span>Enter a name to search users</span>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
