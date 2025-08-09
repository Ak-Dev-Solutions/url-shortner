import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-purple-700 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold hover:underline">
          URL Shortener
        </Link>
        <div>
          <Link href="/" className="hover:underline px-3">
            Home
          </Link>
          <Link href="/about" className="hover:underline px-3">
            About
          </Link>
          {/* Add more nav links here if needed */}
        </div>
      </div>
    </nav>
  );
}
