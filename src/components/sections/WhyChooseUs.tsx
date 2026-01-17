import { Shield, Clock, Award, ThumbsUp, Wrench, Users } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { BUSINESS_INFO } from '@/lib/utils';

const reasons = [
  {
    icon: Shield,
    title: 'Licensed & Insured',
    description: 'Fully licensed electrical contractor with comprehensive insurance for your peace of mind.',
  },
  {
    icon: Clock,
    title: 'Over 15 Years Experience',
    description: `Serving Plymouth, MA and surrounding areas since ${BUSINESS_INFO.established} with quality workmanship.`,
  },
  {
    icon: Award,
    title: 'Quality Workmanship',
    description: 'We take pride in delivering the highest quality electrical work on every project.',
  },
  {
    icon: ThumbsUp,
    title: 'Fair & Competitive Pricing',
    description: 'Honest, upfront pricing with no hidden fees or surprise charges.',
  },
  {
    icon: Wrench,
    title: 'Full-Service Electrician',
    description: 'From small repairs to complete electrical installations, we do it all.',
  },
  {
    icon: Users,
    title: 'Customer Focused',
    description: 'We care about our customers and treat every home like our own.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <SectionHeader
          title="Why Choose RTS Electric?"
          subtitle="We're committed to providing exceptional electrical services with a focus on safety, quality, and customer satisfaction."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div key={reason.title} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-full mb-4">
                <reason.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">{reason.title}</h3>
              <p className="text-text-light">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
