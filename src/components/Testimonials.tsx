import { Star, Quote } from 'lucide-react';
import testimonial1 from '@/assets/testimonial-1.jpg';
import testimonial2 from '@/assets/testimonial-2.jpg';
import testimonial3 from '@/assets/testimonial-3.jpg';

const testimonials = [
  {
    name: 'Sarah Chen',
    score: '8.5',
    country: 'Singapore',
    image: testimonial1,
    content: 'The AI feedback system helped me identify my weaknesses and improve systematically. I achieved my target score in just 3 months!',
    rating: 5,
  },
  {
    name: 'Ahmed Hassan',
    score: '7.0',
    country: 'Egypt',
    image: testimonial2,
    content: 'The mock tests were incredibly realistic. The speaking practice sessions boosted my confidence significantly.',
    rating: 5,
  },
  {
    name: 'Priya Nkomo',
    score: '8.0',
    country: 'South Africa',
    image: testimonial3,
    content: 'Excellent teaching methodology and personalized study plans. The instructors are truly world-class.',
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear from our students who achieved their dream IELTS scores
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-6">
                <Quote className="h-8 w-8 text-primary opacity-50" />
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-energy fill-current" />
                  ))}
                </div>
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Profile */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-card-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Band Score: <span className="font-semibold text-success">{testimonial.score}</span> • {testimonial.country}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};