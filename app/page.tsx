export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-pink-50 p-6">
      <h1 className="text-5xl font-bold text-pink-600 mb-4 text-center">
        Bienvenue sur notre boutique
      </h1>
      <p className="text-lg text-gray-700 mb-6 text-center max-w-md">
        Découvrez nos produits incroyables et profitez de nos offres exclusives.
      </p>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded transition-colors">
        Voir nos produits
      </button>
    </main>
  );
}

