import React from 'react';
import { Supplier } from '../types';

interface SupplierCardProps {
  supplier: Supplier;
  index: number;
  onChange: (id: number, field: keyof Omit<Supplier, 'id'>, value: string) => void;
}

const SupplierCard: React.FC<SupplierCardProps> = ({ supplier, index, onChange }) => {
  const handleChange = (field: keyof Omit<Supplier, 'id'>, value: string) => {
    onChange(supplier.id, field, value);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md transition-shadow hover:shadow-lg">
      <h3 className="text-lg font-bold text-blue-400 mb-4">Fornecedor {index + 1}</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor={`supplier-name-${supplier.id}`} className="block text-sm font-medium text-gray-300 mb-1">
            Nome do Fornecedor
          </label>
          <input
            type="text"
            id={`supplier-name-${supplier.id}`}
            value={supplier.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Nome da empresa"
            className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
          />
        </div>
        <div>
          <label htmlFor={`price-${supplier.id}`} className="block text-sm font-medium text-gray-300 mb-1">
            Preço (R$)
          </label>
          <input
            type="number"
            id={`price-${supplier.id}`}
            value={supplier.price}
            onChange={(e) => handleChange('price', e.target.value)}
            placeholder="1500.00"
            className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
          />
        </div>
        <div>
          <label htmlFor={`delivery-time-${supplier.id}`} className="block text-sm font-medium text-gray-300 mb-1">
            Prazo de Entrega (dias)
          </label>
          <input
            type="number"
            id={`delivery-time-${supplier.id}`}
            value={supplier.deliveryTime}
            onChange={(e) => handleChange('deliveryTime', e.target.value)}
            placeholder="5"
            className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
          />
        </div>
        <div>
          <label htmlFor={`payment-terms-${supplier.id}`} className="block text-sm font-medium text-gray-300 mb-1">
            Condições de Pagamento
          </label>
          <input
            type="text"
            id={`payment-terms-${supplier.id}`}
            value={supplier.paymentTerms}
            onChange={(e) => handleChange('paymentTerms', e.target.value)}
            placeholder="30/60 dias"
            className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
          />
        </div>
        <div>
          <label htmlFor={`notes-${supplier.id}`} className="block text-sm font-medium text-gray-300 mb-1">
            Observações
          </label>
          <textarea
            id={`notes-${supplier.id}`}
            value={supplier.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            rows={2}
            placeholder="Frete grátis, garantia estendida..."
            className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
          ></textarea>
        </div>
      </div>
    </div>
  );
};

export default SupplierCard;