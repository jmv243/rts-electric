import type { Metadata } from 'next';
import { Camera, ImageIcon } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/sections/CTABanner';
import { BUSINESS_INFO } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Photo Gallery',
  description: `View our completed electrical projects. ${BUSINESS_INFO.name} - quality residential and commercial electrical work in Plymouth, MA.`,
};

// Placeholder gallery items - owner can replace with actual photos
const galleryCategories = [
  {
    title: 'Electrical Panels',
    description: 'Service upgrades and panel installations',
    count: 0,
  },
  {
    title: 'Lighting Projects',
    description: 'Recessed lighting and custom installations',
    count: 0,
  },
  {
    title: 'Generator Installations',
    description: 'Whole house generators and transfer panels',
    count: 0,
  },
  {
    title: 'New Construction',
    description: 'Complete electrical for new builds',
    count: 0,
  },
  {
    title: 'Remodeling',
    description: 'Kitchen, bath, and home renovations',
    count: 0,
  },
  {
    title: 'Outdoor & Landscape',
    description: 'Landscape lighting and outdoor electrical',
    count: 0,
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
            <p className="text-xl text-white/90">
              Browse our portfolio of completed electrical projects. See the quality workmanship
              that RTS Electric brings to every job.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="container-custom">
          <SectionHeader
            title="Our Work"
            subtitle="Quality electrical work across residential and commercial projects."
          />

          {/* Coming Soon Notice */}
          <div className="bg-background-alt rounded-2xl p-12 text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
              <Camera className="text-primary" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-text mb-4">Gallery Coming Soon</h2>
            <p className="text-text-light max-w-xl mx-auto mb-6">
              We&apos;re currently updating our gallery with photos of our latest projects.
              Check back soon to see examples of our quality electrical work!
            </p>
            <p className="text-sm text-text-light">
              In the meantime, contact us to discuss your project and request references.
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryCategories.map((category) => (
              <div
                key={category.title}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden group hover:shadow-md transition-all"
              >
                {/* Placeholder Image Area */}
                <div className="aspect-video bg-gray-100 flex items-center justify-center">
                  <ImageIcon className="text-gray-300" size={48} />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-text mb-1">{category.title}</h3>
                  <p className="text-text-light text-sm">{category.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Quality Matters */}
      <section className="py-20 bg-background-alt">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text mb-6">Why Quality Matters</h2>
            <p className="text-text-light mb-8">
              Electrical work isn&apos;t just about getting the job done—it&apos;s about getting it done right.
              Poor electrical work can lead to safety hazards, code violations, and costly repairs down the road.
              At RTS Electric, we take pride in doing every job to the highest standards.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-text-light text-sm">Code Compliant</p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <p className="text-text-light text-sm">Years Experience</p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-text-light text-sm">Satisfaction Focus</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
