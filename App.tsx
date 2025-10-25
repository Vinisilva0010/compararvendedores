
import React, { useState, useCallback } from 'react';
import { Product, Supplier } from './types';
import Header from './components/Header';
import ProductInfoForm from './components/ProductInfoForm';
import SupplierCard from './components/SupplierCard';
import ComparisonTable from './components/ComparisonTable';
import ExportControls from './components/ExportControls';
import Footer from './components/Footer';

const initialSuppliers = (): Supplier[] =>
  Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    name: '',
    price: '',
    deliveryTime: '',
    paymentTerms: '',
    notes: '',
  }));

const App: React.FC = () => {
  const [product, setProduct] = useState<Product>({
    description: '',
    specifications: '',
  });

  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers());

  const handleProductChange = useCallback((field: keyof Product, value: string) => {
    setProduct((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSupplierChange = useCallback((id: number, field: keyof Omit<Supplier, 'id'>, value: string) => {
    setSuppliers((prev) =>
      prev.map((supplier) =>
        supplier.id === id ? { ...supplier, [field]: value } : supplier
      )
    );
  }, []);

  const handleReset = useCallback(() => {
    setProduct({ description: '', specifications: '' });
    setSuppliers(initialSuppliers());
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="space-y-8">
          <ProductInfoForm product={product} onChange={handleProductChange} />
          
          <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Informações dos Fornecedores</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {suppliers.map((supplier, index) => (
                <SupplierCard
                  key={supplier.id}
                  supplier={supplier}
                  index={index}
                  onChange={handleSupplierChange}
                />
              ))}
            </div>
          </div>

          <ComparisonTable suppliers={suppliers} />

          <ExportControls 
            product={product} 
            suppliers={suppliers} 
            onReset={handleReset} 
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
