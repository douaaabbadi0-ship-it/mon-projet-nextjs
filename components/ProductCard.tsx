"use client";

type ProductCardProps = {
  name: string;
  price: number;
  imageUrl: string;
};

export default function ProductCard({ name, price, imageUrl }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img src={imageUrl} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-gray-600 mt-2">{price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}</p>
        <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded w-full">
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}
