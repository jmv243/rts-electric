import type { Metadata } from 'next';
import { Users, Phone, Building2, Handshake } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/sections/CTABanner';
import { BUSINESS_INFO, PARTNERS } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Our Partners',
  description: `Trusted contractor partners of ${BUSINESS_INFO.name}. Professional referrals for your home improvement projects.`,
};

export default function PartnersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Partners</h1>
            <p className="text-xl text-white/90">
              We work with trusted contractors and professionals to provide comprehensive
              home improvement solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Partners Network */}
      <section className="py-20">
        <div className="container-custom">
          <SectionHeader
            title="Trusted Professional Network"
            subtitle="Over the years, we've built relationships with quality contractors we're proud to recommend."
          />

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md hover:border-primary/20 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                    <Building2 className="text-primary" size={28} />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-text mb-1">{partner.name}</h3>
                    <p className="text-text-light text-sm mb-3">Contact: {partner.contact}</p>
                    {partner.phone ? (
                      <a
                        href={`tel:${partner.phone.replace(/[^0-9]/g, '')}`}
                        className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium text-sm"
                      >
                        <Phone size={16} />
                        {partner.phone}
                      </a>
                    ) : (
                      <span className="text-text-light text-sm italic">Contact info coming soon</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Partner */}
      <section className="py-20 bg-background-alt">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text mb-6">Why We Work With Partners</h2>
              <div className="space-y-4 text-text-light">
                <p>
                  Home improvement projects often require multiple skilled trades working together.
                  That&apos;s why we&apos;ve built relationships with contractors we trust—professionals who share
                  our commitment to quality and customer service.
                </p>
                <p>
                  When you need work beyond electrical services, we can connect you with trusted
                  professionals who will treat you with the same respect and deliver the same quality
                  you expect from RTS Electric.
                </p>
                <p>
                  Our partners include carpenters, general contractors, and other specialists who
                  have earned our recommendation through years of excellent work.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-text mb-6">Partner Benefits</h3>
              <div className="space-y-4">
                {[
                  {
                    icon: Handshake,
                    title: 'Trusted Relationships',
                    description: 'Years of working together on projects',
                  },
                  {
                    icon: Users,
                    title: 'Seamless Coordination',
                    description: 'We work well together on complex projects',
                  },
                  {
                    icon: Building2,
                    title: 'Quality Assured',
                    description: 'Partners share our standards for excellence',
                  },
                ].map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <div className="bg-secondary/20 p-2 rounded-lg flex-shrink-0">
                      <benefit.icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text">{benefit.title}</h4>
                      <p className="text-text-light text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Become a Partner */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text mb-4">Interested in Partnering?</h2>
            <p className="text-text-light mb-8">
              Are you a contractor or trade professional interested in working together?
              We&apos;re always looking to connect with quality professionals who share our values.
            </p>
            <a
              href={`mailto:${BUSINESS_INFO.email}?subject=Partnership Inquiry`}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              <Handshake size={20} />
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
