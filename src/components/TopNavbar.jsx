import React from 'react';

const TopNavbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-10">
      <div className="container mx-auto px-4 py-2">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Mon Application</h1>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;