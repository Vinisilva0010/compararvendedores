
import { useMemo } from 'react';
import { Supplier } from '../types';

export const useComparisonLogic = (suppliers: Supplier[]) => {
  const comparison = useMemo(() => {
    let bestPriceId: number | null = null;
    let minPrice = Infinity;
    let bestDeliveryId: number | null = null;
    let minDeliveryTime = Infinity;

    suppliers.forEach((supplier) => {
      // Compare price
      const price = parseFloat(supplier.price);
      if (!isNaN(price) && price > 0 && price < minPrice) {
        minPrice = price;
        bestPriceId = supplier.id;
      }

      // Compare delivery time
      const deliveryTime = parseInt(supplier.deliveryTime, 10);
      if (!isNaN(deliveryTime) && deliveryTime >= 0 && deliveryTime < minDeliveryTime) {
        minDeliveryTime = deliveryTime;
        bestDeliveryId = supplier.id;
      }
    });

    // In case of a tie, don't highlight any to avoid confusion.
    // Check if there's more than one supplier with the minimum price
    const priceTies = suppliers.filter(s => parseFloat(s.price) === minPrice).length > 1;
    if (priceTies) {
      bestPriceId = null;
    }

    // Check if there's more than one supplier with the minimum delivery time
    const deliveryTies = suppliers.filter(s => parseInt(s.deliveryTime, 10) === minDeliveryTime).length > 1;
    if (deliveryTies) {
        bestDeliveryId = null;
    }

    return { bestPriceId, bestDeliveryId };
  }, [suppliers]);

  return comparison;
};
