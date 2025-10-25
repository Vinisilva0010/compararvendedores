
import { Product, Supplier } from '../types';
import { useComparisonLogic } from '../hooks/useComparisonLogic';

// This is required for TypeScript to recognize the jsPDF library loaded from the CDN
declare global {
  interface Window {
    jspdf: any;
  }
}

// Helper function to create a downloadable file from a string
const downloadFile = (filename: string, content: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
};

// Function to export data to CSV
export const exportToCSV = (product: Product, suppliers: Supplier[]) => {
  const activeSuppliers = suppliers.filter(s => s.name.trim() !== '');
  if (activeSuppliers.length === 0) return;

  const headers = ['Fornecedor', 'Preço (R$)', 'Entrega (dias)', 'Pagamento', 'Observações'];
  const rows = activeSuppliers.map(s => [
    `"${s.name.replace(/"/g, '""')}"`,
    s.price,
    s.deliveryTime,
    `"${s.paymentTerms.replace(/"/g, '""')}"`,
    `"${s.notes.replace(/"/g, '""')}"`,
  ]);

  let csvContent = `Produto:,"${product.description.replace(/"/g, '""')}"\n`;
  csvContent += `Especificações:,"${product.specifications.replace(/"/g, '""')}"\n\n`;
  csvContent += headers.join(',') + '\n';
  csvContent += rows.map(row => row.join(',')).join('\n');

  downloadFile('cotacao.csv', csvContent, 'text/csv;charset=utf-8;');
};


// Function to export data to PDF
export const exportToPDF = (product: Product, suppliers: Supplier[]) => {
  const activeSuppliers = suppliers.filter(s => s.name.trim() !== '');
  if (activeSuppliers.length === 0) return;

  // We cannot call hooks in a normal function, so we re-implement the logic here.
  let bestPriceId: number | null = null;
  let minPrice = Infinity;
  let bestDeliveryId: number | null = null;
  let minDeliveryTime = Infinity;

  activeSuppliers.forEach((supplier) => {
    const price = parseFloat(supplier.price);
    if (!isNaN(price) && price > 0 && price < minPrice) {
      minPrice = price;
      bestPriceId = supplier.id;
    }
    const deliveryTime = parseInt(supplier.deliveryTime, 10);
    if (!isNaN(deliveryTime) && deliveryTime >= 0 && deliveryTime < minDeliveryTime) {
      minDeliveryTime = deliveryTime;
      bestDeliveryId = supplier.id;
    }
  });
  if (activeSuppliers.filter(s => parseFloat(s.price) === minPrice).length > 1) bestPriceId = null;
  if (activeSuppliers.filter(s => parseInt(s.deliveryTime, 10) === minDeliveryTime).length > 1) bestDeliveryId = null;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  doc.setFontSize(18);
  doc.text('Relatório de Cotação - Zanvexis', 14, 22);

  doc.setFontSize(12);
  doc.text(`Produto: ${product.description}`, 14, 32);
  if (product.specifications) {
    doc.text(`Especificações: ${product.specifications}`, 14, 38);
  }
  
  const head = [['Fornecedor', 'Preço (R$)', 'Entrega (dias)', 'Pagamento', 'Observações']];
  const body = activeSuppliers.map(s => [
    s.name,
    s.price ? parseFloat(s.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '-',
    s.deliveryTime || '-',
    s.paymentTerms || '-',
    s.notes || '-',
  ]);
  
  doc.autoTable({
    startY: 45,
    head: head,
    body: body,
    didDrawCell: (data: any) => {
      const supplierId = activeSuppliers[data.row.index]?.id;
      // Highlight best price cell
      if (data.column.index === 1 && supplierId === bestPriceId) {
        doc.setFillColor(236, 253, 245); // Tailwind green-50
        doc.rect(data.cell.x, data.cell.y, data.cell.width, data.cell.height, 'F');
        doc.setTextColor(21, 128, 61); // Tailwind green-700
      }
      // Highlight best delivery cell
      if (data.column.index === 2 && supplierId === bestDeliveryId) {
        doc.setFillColor(239, 246, 255); // Tailwind blue-50
        doc.rect(data.cell.x, data.cell.y, data.cell.width, data.cell.height, 'F');
        doc.setTextColor(30, 64, 175); // Tailwind blue-800
      }
    },
    willDrawCell: () => {
        doc.setTextColor(40, 40, 40); // Reset text color
    },
    styles: {
      font: 'helvetica',
      fontSize: 10,
    },
    headStyles: {
      fillColor: [29, 78, 216] // Tailwind blue-700
    },
  });

  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.text(`Página ${i} de ${pageCount}`, doc.internal.pageSize.width - 25, doc.internal.pageSize.height - 10);
    doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')}`, 14, doc.internal.pageSize.height - 10);
  }

  doc.save('cotacao.pdf');
};
