"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">Fakhira Sultan</h1>
        <div className="space-x-4">
          <Link className="px-3 py-1 rounded-md bg-indigo-100 hover:bg-indigo-200" href="/">Home</Link>
          <Link className="px-3 py-1 rounded-md bg-pink-100 hover:bg-pink-200" href="/about">About</Link>
          <Link className="px-3 py-1 rounded-md bg-green-100 hover:bg-green-200" href="/services">Services</Link>
          <Link className="px-3 py-1 rounded-md bg-yellow-100 hover:bg-yellow-200" href="/projects">Projects</Link>
          <Link className="px-3 py-1 rounded-md bg-blue-100 hover:bg-blue-200" href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}