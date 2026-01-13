"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const StoreContext = createContext<any>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<any[]>([]);
  const [sales, setSales] = useState<any[]>([]);
  const [parties, setParties] = useState<any[]>([]);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]); // Naya khana
  const [settings, setSettings] = useState({
    shopName: "NFC Miankhel Traders",
    address: "Kot Addu, Punjab",
    phone: "+92 300 0000000",
  });

  // Load Data from LocalStorage
  useEffect(() => {
    const savedItems = localStorage.getItem("nfc_items");
    const savedSales = localStorage.getItem("nfc_sales");
    const savedParties = localStorage.getItem("nfc_parties");
    const savedExpenses = localStorage.getItem("nfc_expenses");
    const savedPurchases = localStorage.getItem("nfc_purchases");
    const savedSettings = localStorage.getItem("nfc_settings");

    if (savedItems) setItems(JSON.parse(savedItems));
    if (savedSales) setSales(JSON.parse(savedSales));
    if (savedParties) setParties(JSON.parse(savedParties));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedPurchases) setPurchases(JSON.parse(savedPurchases));
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  // Save Data
  useEffect(() => {
    localStorage.setItem("nfc_items", JSON.stringify(items));
    localStorage.setItem("nfc_sales", JSON.stringify(sales));
    localStorage.setItem("nfc_parties", JSON.stringify(parties));
    localStorage.setItem("nfc_expenses", JSON.stringify(expenses));
    localStorage.setItem("nfc_purchases", JSON.stringify(purchases));
    localStorage.setItem("nfc_settings", JSON.stringify(settings));
  }, [items, sales, parties, expenses, purchases, settings]);

  const addItem = (item: any) => setItems([...items, { ...item, id: Date.now().toString() }]);
  
  const addSale = (sale: any) => {
    setSales([...sales, { ...sale, id: 'INV-' + Math.random().toString(36).substr(2, 6).toUpperCase() }]);
    setItems(items.map(item => {
      const soldItem = sale.items.find((si: any) => si.itemId === item.id);
      return soldItem ? { ...item, stock: item.stock - soldItem.quantity } : item;
    }));
  };

  // 🔥 Naya Function: Purchase record aur Stock update
  const addPurchase = (purchase: any) => {
    setPurchases([...purchases, { ...purchase, id: 'PUR-' + Date.now() }]);
    setItems(items.map(item => {
      const boughtItem = purchase.items.find((bi: any) => bi.itemId === item.id);
      return boughtItem ? { ...item, stock: item.stock + boughtItem.quantity } : item;
    }));
  };

  const addExpense = (exp: any) => setExpenses([...expenses, { ...exp, id: Date.now() }]);
  const updateSettings = (newSettings: any) => setSettings(newSettings);
  const clearAllData = () => { if(confirm("Sab delete kar dein?")) localStorage.clear(); window.location.reload(); };

  return (
    <StoreContext.Provider value={{ items, sales, parties, expenses, purchases, settings, addItem, addSale, addPurchase, addExpense, updateSettings, clearAllData }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);