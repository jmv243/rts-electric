import type { Metadata } from 'next';
import {
  Bell,
  Thermometer,
  Lightbulb,
  Zap,
  LayoutGrid,
  Power,
  Home,
  Hammer,
  TreePine,
  Waves,
  Monitor,
  Cable,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/sections/CTABanner';
import { BUSINESS_INFO, SERVICES } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Our Services',
  description: `Professional electrical services from ${BUSINESS_INFO.name}. Residential and commercial electrical work including service upgrades, generators, lighting, and more.`,
};

const iconMap: { [key: string]: React.ComponentType<{ className?: string; size?: number }> } = {
  Bell,
  Thermometer,
  Lightbulb,
  Zap,
  LayoutGrid,
  Power,
  Home,
  Hammer,
  TreePine,
  Waves,
  Monitor,
  Cable,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Electrical Services</h1>
            <p className="text-xl text-white/90">
              Specializing in residential and commercial wiring of all types and sizes.
              Quality workmanship at fair and competitive prices.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container-custom">
          <SectionHeader
            title="Complete Electrical Solutions"
            subtitle="From simple repairs to complex installations, we have the expertise to handle all your electrical needs."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => {
              const IconComponent = iconMap[service.icon] || Zap;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-primary/20 transition-all group"
                >
                  <div className="bg-primary/10 p-4 rounded-xl w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-text mb-3">{service.title}</h3>
                  <p className="text-text-light">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Residential vs Commercial */}
      <section className="py-20 bg-background-alt">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Residential */}
            <div className="bg-white rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary p-3 rounded-xl">
                  <Home className="text-white" size={28} />
                </div>
                <h2 className="text-2xl font-bold text-text">Residential Services</h2>
              </div>
              <p className="text-text-light mb-6">
                We provide comprehensive electrical services for homeowners, from simple repairs
                to complete home rewiring and upgrades.
              </p>
              <ul className="space-y-3">
                {[
                  'Electrical panel upgrades',
                  'Whole house generators',
                  'Kitchen and bath remodeling',
                  'Lighting design and installation',
                  'Smart home wiring',
                  'Safety inspections and code compliance',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full" />
                    <span className="text-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Commercial */}
            <div className="bg-white rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary p-3 rounded-xl">
                  <LayoutGrid className="text-white" size={28} />
                </div>
                <h2 className="text-2xl font-bold text-text">Commercial Services</h2>
              </div>
              <p className="text-text-light mb-6">
                RTS Electric serves businesses of all sizes with reliable commercial
                electrical services to keep your operations running smoothly.
              </p>
              <ul className="space-y-3">
                {[
                  'Commercial wiring and installation',
                  'Electrical system maintenance',
                  'Emergency electrical repairs',
                  'Lighting retrofits and upgrades',
                  'Data and communication wiring',
                  'Code compliance and inspections',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full" />
                    <span className="text-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-20">
        <div className="container-custom">
          <SectionHeader
            title="Our Service Process"
            subtitle="We make getting electrical work done simple and stress-free."
          />

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Contact Us',
                description: 'Call or fill out our contact form to describe your electrical needs.',
              },
              {
                step: '02',
                title: 'Free Estimate',
                description: 'We provide a free in-home consultation and detailed estimate.',
              },
              {
                step: '03',
                title: 'Schedule Work',
                description: 'We work with your schedule to find a convenient time.',
              },
              {
                step: '04',
                title: 'Quality Results',
                description: 'Our licensed electricians complete your project to the highest standards.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-5xl font-bold text-secondary/30 mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold text-text mb-2">{item.title}</h3>
                <p className="text-text-light text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
