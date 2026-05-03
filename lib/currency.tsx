"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Currency = "USD" | "KES";
type CurrencyCtx = { currency: Currency; setCurrency: (c: Currency) => void };

const CurrencyContext = createContext<CurrencyCtx>({ currency: "USD", setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD");

  // Persist to localStorage
  useEffect(() => {
    const saved = localStorage.getItem("kq.currency") as Currency | null;
    if (saved === "USD" || saved === "KES") setCurrencyState(saved);
  }, []);

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    localStorage.setItem("kq.currency", c);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
