import { createContext, useContext, useState } from 'react';
import { CURRENCIES } from '@/utils/constants';
import { formatCurrency } from '@/utils/priceUtils';
import { storageService } from '@/services/storageService';

export const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(() =>
    storageService.get('currency', import.meta.env.VITE_DEFAULT_CURRENCY || 'USD')
  );

  const setCurrency = (code) => {
    if (!CURRENCIES[code]) return;
    setCurrencyState(code);
    storageService.set('currency', code);
  };

  const formatPrice = (amountUSD) => formatCurrency(amountUSD, currency);

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        currencies: Object.values(CURRENCIES),
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}
