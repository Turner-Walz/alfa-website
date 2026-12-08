"use client";

import { useEffect } from "react";

// Empties the saved stock cart once an order is confirmed paid.
export default function ClearStockCart() {
  useEffect(() => {
    try {
      localStorage.removeItem("alfa-stock-cart-v1");
    } catch {}
  }, []);
  return null;
}
