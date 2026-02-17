"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex gap-6">
        <Link href="/" className={pathname === "/" ? "text-yellow-400" : "hover:text-gray-300"}>
          Accueil
        </Link>
        <Link href="/products" className={pathname === "/products" ? "text-yellow-400" : "hover:text-gray-300"}>
          Produits
        </Link>
        <Link href="/contact" className={pathname === "/contact" ? "text-yellow-400" : "hover:text-gray-300"}>
          Contact
        </Link>
      </div>
    </nav>
  );
}
