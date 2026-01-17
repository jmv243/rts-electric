import type { Metadata } from 'next';
import { Shield, Award, Users, Heart, CheckCircle } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/sections/CTABanner';
import { BUSINESS_INFO } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${BUSINESS_INFO.name} - ${BUSINESS_INFO.tagline}. Owned by ${BUSINESS_INFO.owner}, serving Plymouth, MA since ${BUSINESS_INFO.established}.`,
};

const values = [
  {
    icon: Heart,
    title: 'Customer First',
    description: 'We care about our customers and strive to give you the best quality workmanship at a fair and competitive price.',
  },
  {
    icon: Shield,
    title: 'Safety & Quality',
    description: 'Every job is completed to the highest safety standards and building codes, ensuring your family\'s protection.',
  },
  {
    icon: Award,
    title: 'Professional Excellence',
    description: 'Our work speaks for itself. We take pride in delivering exceptional results on every project.',
  },
  {
    icon: Users,
    title: 'Fair Treatment',
    description: 'Honest, transparent communication and pricing. No hidden fees, no surprises.',
  },
];

const commitments = [
  'Licensed and fully insured electrical contractor',
  'Free in-home consultations and estimates',
  'Clean and respectful work environment',
  'Prompt and reliable service',
  'Quality workmanship guaranteed',
  'Fair and competitive pricing',
];

export default function AboutPage() {
  const currentYear = new Date().getFullYear();
  const yearsInBusiness = currentYear - BUSINESS_INFO.established;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About RTS Electric</h1>
            <p className="text-xl text-white/90">
              &ldquo;{BUSINESS_INFO.tagline}&rdquo; — Our motto is at the center of everything we do.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text mb-6">Our Story</h2>
              <div className="space-y-4 text-text-light">
                <p>
                  Founded in {BUSINESS_INFO.established} by {BUSINESS_INFO.owner}, RTS Electric has been proudly
                  serving Plymouth, Massachusetts and the surrounding South Shore communities for over {yearsInBusiness} years.
                </p>
                <p>
                  What started as a commitment to provide honest, quality electrical services has grown into a
                  trusted name in residential and commercial electrical work. Our motto, &ldquo;{BUSINESS_INFO.tagline},&rdquo;
                  reflects our dedication to treating every customer with respect and delivering work we stand behind.
                </p>
                <p>
                  We believe that fair treatment and courteous customer interactions are essential throughout every
                  project. Whether it&apos;s a simple repair or a complete electrical installation, we approach every
                  job with the same level of professionalism and attention to detail.
                </p>
              </div>
            </div>

            <div className="bg-background-alt rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4">
                  <div className="text-4xl font-bold text-primary mb-2">{yearsInBusiness}+</div>
                  <div className="text-text-light text-sm">Years of Experience</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-4xl font-bold text-primary mb-2">{BUSINESS_INFO.established}</div>
                  <div className="text-text-light text-sm">Established</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-4xl font-bold text-primary mb-2">12+</div>
                  <div className="text-text-light text-sm">Services Offered</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-4xl font-bold text-primary mb-2">100%</div>
                  <div className="text-text-light text-sm">Licensed & Insured</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-background-alt">
        <div className="container-custom">
          <SectionHeader
            title="Our Values"
            subtitle="The principles that guide our work and relationships with customers."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-xl p-6 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                  <value.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">{value.title}</h3>
                <p className="text-text-light text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeader
              title="Our Commitment to You"
              subtitle="When you choose RTS Electric, you can expect:"
            />

            <div className="grid sm:grid-cols-2 gap-4 text-left mt-8">
              {commitments.map((commitment) => (
                <div key={commitment} className="flex items-center gap-3">
                  <CheckCircle className="text-secondary flex-shrink-0" size={24} />
                  <span className="text-text">{commitment}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Owner */}
      <section className="py-20 bg-background-alt">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text mb-6">Meet the Owner</h2>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">RS</span>
              </div>
              <h3 className="text-2xl font-semibold text-text mb-2">{BUSINESS_INFO.owner}</h3>
              <p className="text-primary font-medium mb-4">Owner & Master Electrician</p>
              <p className="text-text-light">
                Rick founded RTS Electric with a simple vision: to provide electrical services the way they should be —
                with honesty, quality, and respect for every customer. With over {yearsInBusiness} years of experience,
                Rick personally oversees every project to ensure it meets his high standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
