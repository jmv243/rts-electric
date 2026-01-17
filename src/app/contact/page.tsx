import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { BUSINESS_INFO } from '@/lib/utils';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact ${BUSINESS_INFO.name} for a free estimate. Call ${BUSINESS_INFO.phoneFormatted} or email ${BUSINESS_INFO.email}. Serving Plymouth, MA and surrounding areas.`,
};

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    content: BUSINESS_INFO.phoneFormatted,
    href: `tel:${BUSINESS_INFO.phone}`,
    description: 'Call us for immediate assistance',
  },
  {
    icon: Mail,
    title: 'Email',
    content: BUSINESS_INFO.email,
    href: `mailto:${BUSINESS_INFO.email}`,
    description: 'Send us a detailed message',
  },
  {
    icon: MapPin,
    title: 'Address',
    content: BUSINESS_INFO.address.full,
    href: `https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address.full)}`,
    description: 'Plymouth, MA & surrounding areas',
  },
  {
    icon: Clock,
    title: 'Service Hours',
    content: 'Mon - Fri: 7AM - 5PM',
    href: null,
    description: 'Emergency services available',
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl text-white/90">
              Ready to get started? Contact us today for a free in-home consultation and estimate.
              We&apos;re here to help with all your electrical needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-text mb-6">Request a Free Estimate</h2>
              <p className="text-text-light mb-8">
                Fill out the form below and we&apos;ll get back to you as soon as possible
                to discuss your electrical project.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-text mb-6">Get In Touch</h2>
              <p className="text-text-light mb-8">
                Prefer to reach out directly? Here&apos;s how you can contact us.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-4 bg-background-alt rounded-xl"
                  >
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                      <item.icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text">{item.title}</h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-primary hover:text-primary-dark transition-colors"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <span className="text-text">{item.content}</span>
                      )}
                      <p className="text-text-light text-sm mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Service Area */}
              <div className="mt-8 p-6 bg-secondary/10 rounded-xl border border-secondary/30">
                <h3 className="font-semibold text-text mb-2">Service Area</h3>
                <p className="text-text-light text-sm">
                  We proudly serve Plymouth, MA and the surrounding South Shore communities,
                  including Kingston, Duxbury, Marshfield, Pembroke, Halifax, Hanover, and more.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-background-alt py-20">
        <div className="container-custom">
          <SectionHeader
            title="Our Location"
            subtitle="Conveniently located in Plymouth, MA to serve the South Shore."
          />

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="aspect-video bg-gray-200 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-text mb-2">
                  {BUSINESS_INFO.address.full}
                </h3>
                <p className="text-text-light mb-4">
                  Serving Plymouth, MA and surrounding areas
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address.full)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
