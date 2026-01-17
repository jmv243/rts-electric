import { Phone, ArrowRight, Shield, Award, Clock } from 'lucide-react';
import Button from '@/components/ui/Button';
import { BUSINESS_INFO } from '@/lib/utils';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container-custom relative" style={{ paddingTop: '5rem', paddingBottom: '7rem' }}>
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Award size={18} className="text-secondary" />
            <span className="text-sm font-medium">Trusted Since {BUSINESS_INFO.established}</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Professional Electrical Services You Can Trust
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-secondary font-semibold mb-4">
            &ldquo;{BUSINESS_INFO.tagline}&rdquo;
          </p>

          {/* Description */}
          <p className="text-lg text-white/90 mb-8 max-w-2xl">
            RTS Electric provides quality workmanship at fair and competitive prices.
            Specializing in residential and commercial electrical wiring for Plymouth, MA
            and surrounding areas.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button href="/contact" variant="secondary" size="lg">
              Get Free Estimate
              <ArrowRight size={20} className="ml-2" />
            </Button>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 py-3 rounded-lg transition-colors text-lg font-semibold"
            >
              <Phone size={20} />
              {BUSINESS_INFO.phoneFormatted}
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Shield size={20} className="text-secondary" />
              <span className="text-sm">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={20} className="text-secondary" />
              <span className="text-sm">Free Estimates</span>
            </div>
            <div className="flex items-center gap-2">
              <Award size={20} className="text-secondary" />
              <span className="text-sm">Quality Workmanship</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
