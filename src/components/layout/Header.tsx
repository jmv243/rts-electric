'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone, Zap } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/utils';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Partners', href: '/partners' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top bar with phone */}
      <div className="bg-primary text-white">
        <div className="container-custom flex justify-between items-center text-sm" style={{ paddingTop: '0.75rem', paddingBottom: '0.75rem' }}>
          <span className="hidden sm:block">{BUSINESS_INFO.tagline}</span>
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="flex items-center gap-2 hover:text-secondary transition-colors ml-auto sm:ml-0"
          >
            <Phone size={16} />
            <span className="font-semibold">{BUSINESS_INFO.phoneFormatted}</span>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-lg group-hover:bg-primary-dark transition-colors">
              <Zap className="text-secondary" size={28} />
            </div>
            <div>
              <span className="text-2xl font-bold text-primary">{BUSINESS_INFO.name}</span>
              <span className="hidden sm:block text-xs text-text-light">Licensed Electrician</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-text hover:text-primary font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-secondary hover:after:w-full after:transition-all"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-secondary hover:bg-secondary-dark text-accent font-semibold px-6 py-2.5 rounded-lg transition-colors"
            >
              Free Estimate
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-text hover:text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-text hover:text-primary font-medium transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="bg-secondary hover:bg-secondary-dark text-accent font-semibold px-6 py-3 rounded-lg transition-colors text-center mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Free Estimate
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
