import Navbar from "../components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Ma Boutique",
  description: "Exemple Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-gray-50">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
