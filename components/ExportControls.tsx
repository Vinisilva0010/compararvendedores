
import React from 'react';
import { Product, Supplier } from '../types';
import { exportToCSV, exportToPDF } from '../services/exportService';

interface ExportControlsProps {
  product: Product;
  suppliers: Supplier[];
  onReset: () => void;
}

const ExportControls: React.FC<ExportControlsProps> = ({ product, suppliers, onReset }) => {
  const activeSuppliers = suppliers.filter(s => s.name.trim() !== '');
  const hasData = product.description.trim() !== '' && activeSuppliers.length > 0;

  const handleExportCSV = () => {
    if (hasData) {
      exportToCSV(product, suppliers);
    } else {
      alert('Por favor, preencha a descrição do produto e ao menos um fornecedor para exportar.');
    }
  };
  
  const handleExportPDF = () => {
    if (hasData) {
      exportToPDF(product, suppliers);
    } else {
      alert('Por favor, preencha a descrição do produto e ao menos um fornecedor para exportar.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={handleExportPDF}
          disabled={!hasData}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-lg shadow-md hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>
          Exportar PDF
        </button>
        <button
          onClick={handleExportCSV}
          disabled={!hasData}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 12.5a.5.5 0 01-.5-.5v-4a.5.5 0 011 0v4a.5.5 0 01-.5.5z" /><path d="M10 12.5a.5.5 0 01-.5-.5v-4a.5.5 0 011 0v4a.5.5 0 01-.5.5zM8.5 10a.5.5 0 01.5-.5h2a.5.5 0 010 1h-2a.5.5 0 01-.5-.5zM10 3a1 1 0 011 1v1.083l.894.447a1 1 0 01.553 1.342l-1.28 2.56a1 1 0 01-1.334.447L10 8.583l-.894.447a1 1 0 01-1.334-.447l-1.28-2.56a1 1 0 01.553-1.342L7 5.083V4a1 1 0 011-1h2z" /><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" /></svg>
          Exportar CSV
        </button>
        <button
          onClick={onReset}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gray-500 text-white font-bold rounded-lg shadow-md hover:bg-gray-600 transition-colors"
        >
         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.899 2.186l-1.32.771a5.002 5.002 0 00-8.58-1.745H5V5a1 1 0 01-2 0V3a1 1 0 011-1zm12 15a1 1 0 01-1-1v-2.101a7.002 7.002 0 01-11.899-2.186l1.32-.771a5.002 5.002 0 008.58 1.745H15V15a1 1 0 012 0v2a1 1 0 01-1 1z" clipRule="evenodd" /></svg>
          Limpar Tudo
        </button>
      </div>
    </div>
  );
};

export default ExportControls;
