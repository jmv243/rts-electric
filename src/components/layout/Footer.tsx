import Link from 'next/link';
import { Phone, Mail, MapPin, Zap, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/utils';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Partners', href: '/partners' },
  { name: 'Contact', href: '/contact' },
];

const services = [
  { name: 'Electrical Upgrades', href: '/services#service-upgrades' },
  { name: 'Generator Installation', href: '/services#generators' },
  { name: 'Recessed Lighting', href: '/services#recessed-lighting' },
  { name: 'New Construction', href: '/services#new-construction' },
  { name: 'Home Remodeling', href: '/services#remodeling' },
  { name: 'View All Services', href: '/services' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const yearsInBusiness = currentYear - BUSINESS_INFO.established;

  return (
    <footer className="bg-accent text-white">
      {/* Main footer content */}
      <div className="container-custom" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-2 rounded-lg">
                <Zap className="text-secondary" size={24} />
              </div>
              <span className="text-xl font-bold">{BUSINESS_INFO.name}</span>
            </Link>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              {BUSINESS_INFO.tagline}. Providing quality electrical services to Plymouth, MA
              and surrounding areas for over {yearsInBusiness} years.
            </p>
            <div className="flex items-center gap-2 text-secondary">
              <Clock size={16} />
              <span className="text-sm">Serving since {BUSINESS_INFO.established}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-secondary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-300 hover:text-secondary transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center gap-3 text-gray-300 hover:text-secondary transition-colors"
                >
                  <Phone size={18} className="text-secondary flex-shrink-0" />
                  <span>{BUSINESS_INFO.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-3 text-gray-300 hover:text-secondary transition-colors"
                >
                  <Mail size={18} className="text-secondary flex-shrink-0" />
                  <span className="text-sm">{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm">{BUSINESS_INFO.address.full}</span>
              </li>
            </ul>

            {/* CTA */}
            <Link
              href="/contact"
              className="inline-block mt-6 bg-secondary hover:bg-secondary-dark text-accent font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm"
            >
              Get Free Estimate
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="container-custom flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-gray-400" style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
          <p>&copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Licensed & Insured Electrical Contractor</p>
        </div>
      </div>
    </footer>
  );
}
