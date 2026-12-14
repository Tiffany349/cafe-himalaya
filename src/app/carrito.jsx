"use client";
import { useCart } from "../context/CartContext";

export default function CarritoPage() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Carrito de Compras</h2>
      {cart.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b py-2">
              <div>
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)}</p>
              </div>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, e.target.value)}
                className="w-16 border rounded"
              />
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              >
                Eliminar
              </button>
            </div>
          ))}
          <h3 className="text-lg font-bold mt-4">Total a Pagar: ${total.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
}
