"use client";
import { useState } from "react";
import { CartProvider } from "../context/CartContext";
import "./globals.css";
import CarritoPage from "./carrito";

export default function RootLayout({ children }) {
  const [showCart, setShowCart] = useState(false);

  return (
    <html lang="es">
      <body className="bg-gray-100">
        <CartProvider>
          <header className="bg-pink-900 text-white p-4 flex justify-between items-center">
            <h1 className="font-bold text-2xl">Café Himalaya</h1>
            <button onClick={() => setShowCart(!showCart)}>
              <img
                src="/carrito.png"
                alt="Carrito de compras"
                className="w-8 h-8 hover:opacity-80"
              />
            </button>
          </header>

          {children}

          {showCart && (
            <aside className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg border-l p-4 z-50">
              <button
                onClick={() => setShowCart(false)}

              >
                <img
                  src="/x.png"

                  alt="icono"
                  className="text-red-100 font-bold mb-4 w-6 h-6 hover:opacity-80"
                />
              </button>
              <CarritoPage />
            </aside>
          )}
        </CartProvider>
      </body>
    </html>
  );
}
