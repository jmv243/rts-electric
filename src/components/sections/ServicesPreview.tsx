import {
  Bell,
  Thermometer,
  Lightbulb,
  Zap,
  Power,
  Home,
} from 'lucide-react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const featuredServices = [
  {
    icon: Zap,
    title: 'Service Upgrades',
    description: 'New service installations and upgrades for homes and businesses.',
  },
  {
    icon: Power,
    title: 'Generators',
    description: 'Generator transfer panels and whole house generators for backup power.',
  },
  {
    icon: Lightbulb,
    title: 'Recessed Lighting',
    description: 'Custom recessed lighting and controls for beautiful illumination.',
  },
  {
    icon: Home,
    title: 'New Construction',
    description: 'Complete custom electrical work for newly built properties.',
  },
  {
    icon: Bell,
    title: 'Safety Systems',
    description: 'Smoke detector and CO upgrades to keep your family safe.',
  },
  {
    icon: Thermometer,
    title: 'HVAC Electrical',
    description: 'Complete electrical work for heating and air conditioning.',
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-background-alt">
      <div className="container-custom">
        <SectionHeader
          title="Our Electrical Services"
          subtitle="From simple repairs to complete electrical installations, we handle all your residential and commercial electrical needs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((service) => (
            <Card key={service.title} hover>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                  <service.icon className="text-primary" size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text mb-2">{service.title}</h3>
                  <p className="text-text-light text-sm">{service.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button href="/services" variant="primary">
            View All Services
            <ArrowRight size={18} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
