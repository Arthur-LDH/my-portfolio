'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Accueil' },
    { href: '/projects', label: 'Projets' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="absolute top-0 left-0 right-0 z-40 bg-gradient-to-b from-gray-900/80 to-transparent backdrop-blur-sm border-b border-gray-700/50">
      <div className="mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 border-2 border-blue-500 rounded-lg flex items-center justify-center group-hover:border-blue-400 transition-colors">
            <span className="text-blue-500 font-bold text-lg group-hover:text-blue-400 transition-colors">P</span>
          </div>
          <span className="text-xl font-bold text-white font-mono hidden md:inline-block">
            Portfolio
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6 md:gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm md:text-base font-mono transition-colors ${
                  isActive
                    ? 'text-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-500"></span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
