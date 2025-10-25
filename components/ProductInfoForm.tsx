import React from 'react';
import { Product } from '../types';

interface ProductInfoFormProps {
  product: Product;
  onChange: (field: keyof Product, value: string) => void;
}

const ProductInfoForm: React.FC<ProductInfoFormProps> = ({ product, onChange }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-100 mb-4">Produto ou Serviço</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="product-description" className="block text-sm font-medium text-gray-300 mb-1">
            Descrição
          </label>
          <input
            type="text"
            id="product-description"
            value={product.description}
            onChange={(e) => onChange('description', e.target.value)}
            placeholder="Ex: Laptop para desenvolvimento"
            className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
          />
        </div>
        <div>
          <label htmlFor="product-specifications" className="block text-sm font-medium text-gray-300 mb-1">
            Especificações (Opcional)
          </label>
          <input
            type="text"
            id="product-specifications"
            value={product.specifications}
            onChange={(e) => onChange('specifications', e.target.value)}
            placeholder="Ex: 16GB RAM, 512GB SSD, Core i7"
            className="w-full px-3 py-2 border border-gray-600 bg-gray-700 text-white rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductInfoForm;