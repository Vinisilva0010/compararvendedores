
import React from 'react';

const ZanvexisLogo: React.FC = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-blue-700 shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center space-x-4">
        <ZanvexisLogo />
        <h1 className="text-2xl font-bold text-white">
          Zanvexis App de Cotação Rápida
        </h1>
      </div>
    </header>
  );
};

export default Header;
