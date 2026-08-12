import React, { createContext, useContext, useState } from 'react';
import { CurrencyCode, CurrencyConfig } from '../types';
import { currencies } from '../data/mockData';

interface CurrencyContextType {
  currentCurrency: CurrencyConfig;
  setCurrencyByCode: (code: CurrencyCode) => void;
  formatPrice: (priceNGN: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyConfig>(currencies[0]);

  const setCurrencyByCode = (code: CurrencyCode) => {
    const found = currencies.find((c) => c.code === code);
    if (found) {
      setCurrentCurrency(found);
    }
  };

  const formatPrice = (priceNGN: number): string => {
    // Convert base NGN to target currency
    const converted = priceNGN * currentCurrency.rate;
    
    // Format appropriately: round off to whole numbers for large estate prices
    const rounded = Math.round(converted);
    
    // Format with commas
    const formatted = new Intl.NumberFormat('en-US').format(rounded);
    
    return `${currentCurrency.symbol}${formatted}`;
  };

  return (
    <CurrencyContext.Provider value={{ currentCurrency, setCurrencyByCode, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
