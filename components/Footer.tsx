
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12 py-6">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Zanvexis - A Revolução das Automações</p>
      </div>
    </footer>
  );
};

export default Footer;
