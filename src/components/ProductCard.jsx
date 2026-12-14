"use client";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="border p-4 rounded shadow bg-white">
      <img src={product.image} alt={product.name} className="w-full aspect-square object-cover rounded" />
      <h3 className="text-lg font-bold mt-2">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.description}</p>
      <p className="font-semibold mt-1">${product.price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)} className="bg-pink-900 text-white px-4 py-2 mt-2 rounded hover:bg-green-700" > Agregar </button>
    </div>
  );
}
