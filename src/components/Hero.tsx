import { ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-image.jpg';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-16 bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-primary-foreground">
            <div className="flex items-center space-x-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-energy fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium">Trusted by 10,000+ students</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Master IELTS with
              <span className="block text-energy">Confidence</span>
            </h1>

            <p className="text-xl text-primary-foreground/80 mb-8 max-w-lg">
              Achieve your target band score with our proven methodology, expert instructors, 
              and AI-powered practice tests. Join thousands of successful students worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button variant="energy" size="lg" className="group">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline-white" size="lg">
                View Success Stories
              </Button>
            </div>

            <div className="flex items-center space-x-8">
              <div>
                <div className="text-2xl font-bold">98%</div>
                <div className="text-sm text-primary-foreground/70">Success Rate</div>
              </div>
              <div>
                <div className="text-2xl font-bold">8.5</div>
                <div className="text-sm text-primary-foreground/70">Avg Band Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold">30K+</div>
                <div className="text-sm text-primary-foreground/70">Students</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-large">
              <img
                src={heroImage}
                alt="IELTS students studying together"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};