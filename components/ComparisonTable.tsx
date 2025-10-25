
import React from 'react';
import { Supplier } from '../types';
import { useComparisonLogic } from '../hooks/useComparisonLogic';
import TrophyIcon from './icons/TrophyIcon';
import StarIcon from './icons/StarIcon';

interface ComparisonTableProps {
  suppliers: Supplier[];
}

const ComparisonTable: React.FC<ComparisonTableProps> = ({ suppliers }) => {
  const { bestPriceId, bestDeliveryId } = useComparisonLogic(suppliers);
  const activeSuppliers = suppliers.filter(s => s.name.trim() !== '');

  if (activeSuppliers.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Quadro Comparativo</h2>
        <p className="text-gray-500">Preencha os dados de ao menos um fornecedor para ver a comparação.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <h2 className="text-2xl font-bold text-gray-700 p-6">Quadro Comparativo</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-max text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Fornecedor</th>
              <th className="p-4 font-semibold text-gray-600 text-right">Preço (R$)</th>
              <th className="p-4 font-semibold text-gray-600 text-right">Entrega (dias)</th>
              <th className="p-4 font-semibold text-gray-600">Pagamento</th>
              <th className="p-4 font-semibold text-gray-600">Observações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {activeSuppliers.map((supplier) => (
              <tr key={supplier.id} className="hover:bg-gray-50">
                <td className="p-4 font-medium">{supplier.name}</td>
                <td className={`p-4 text-right font-medium ${supplier.id === bestPriceId ? 'text-green-600' : ''}`}>
                  <div className="flex items-center justify-end gap-2">
                    {supplier.id === bestPriceId && <TrophyIcon className="w-5 h-5 text-green-500" />}
                    {supplier.price ? parseFloat(supplier.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '-'}
                  </div>
                </td>
                <td className={`p-4 text-right font-medium ${supplier.id === bestDeliveryId ? 'text-blue-600' : ''}`}>
                   <div className="flex items-center justify-end gap-2">
                    {supplier.id === bestDeliveryId && <StarIcon className="w-5 h-5 text-blue-500" />}
                    {supplier.deliveryTime || '-'}
                  </div>
                </td>
                <td className="p-4 text-gray-600">{supplier.paymentTerms || '-'}</td>
                <td className="p-4 text-gray-600 max-w-xs truncate">{supplier.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonTable;
