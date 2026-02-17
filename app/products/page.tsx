// app/page.tsx
import ProductCard from "../../components/ProductCard";

const products = [
  { 
    id: 1, 
    name: "MacBook Pro", 
    price: 2499, 
    imageUrl: "/macbook.png" 
  },
  { 
    id: 2, 
    name: "iPhone 15", 
    price: 999, 
    imageUrl: "/iphone_15.png" 
  },
  { 
    id: 3, 
    name: "AirPods Pro", 
    price: 249, 
    imageUrl: "/airpods_pro.png" 
  },
];

export default function ProductsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Nos Produits</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            imageUrl={product.imageUrl}
          />
        ))}
      </div>
    </main>
  );
}