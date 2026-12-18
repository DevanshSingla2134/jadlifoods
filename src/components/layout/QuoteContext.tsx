"use client";

import React, { createContext, useContext, useState } from "react";

interface QuoteContextType {
  isOpen: boolean;
  preselectedProduct: string;
  openQuote: (productName?: string) => void;
  closeQuote: () => void;
}

const QuoteContext = createContext<QuoteContextType>({
  isOpen: false,
  preselectedProduct: "",
  openQuote: () => {},
  closeQuote: () => {},
});

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState("");

  const openQuote = (productName = "") => {
    setPreselectedProduct(productName);
    setIsOpen(true);
  };

  const closeQuote = () => setIsOpen(false);

  return (
    <QuoteContext.Provider value={{ isOpen, preselectedProduct, openQuote, closeQuote }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteModal() {
  return useContext(QuoteContext);
}
