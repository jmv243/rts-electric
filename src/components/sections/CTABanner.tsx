import { Phone, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { BUSINESS_INFO } from '@/lib/utils';

export default function CTABanner() {
  return (
    <section className="bg-primary" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Ready to Get Started?
            </h2>
            <p className="text-white/90 text-lg">
              Contact us today for a free in-home consultation and estimate.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button href="/contact" variant="secondary" size="lg">
              Request Estimate
              <ArrowRight size={20} className="ml-2" />
            </Button>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg transition-colors text-lg font-semibold"
            >
              <Phone size={20} />
              {BUSINESS_INFO.phoneFormatted}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
