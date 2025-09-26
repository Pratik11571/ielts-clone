import { Mic, FileText, Target, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: Mic,
    title: 'Speaking Practice',
    description: 'Real-time AI feedback on pronunciation, fluency, and speaking confidence with personalized improvement plans.',
    color: 'primary',
  },
  {
    icon: FileText,
    title: 'Writing Assessment',
    description: 'Expert-reviewed writing tasks with detailed band score breakdown and improvement recommendations.',
    color: 'success',
  },
  {
    icon: Target,
    title: 'Mock Tests',
    description: 'Full-length practice tests that simulate real IELTS conditions with instant results and analytics.',
    color: 'energy',
  },
  {
    icon: Brain,
    title: 'AI Band Predictor',
    description: 'Advanced AI analysis of your performance to accurately predict your likely IELTS band score.',
    color: 'secondary',
  },
];

export const Features = () => {
  return (
    <section id="courses" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive IELTS preparation with cutting-edge technology and proven teaching methods
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`inline-flex p-3 rounded-xl bg-${feature.color} mb-6`}>
                  <Icon className={`h-8 w-8 text-${feature.color}-foreground`} />
                </div>
                
                <h3 className="text-xl font-semibold text-card-foreground mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {feature.description}
                </p>

                <Button variant="ghost" className="group-hover:text-primary transition-colors">
                  Learn More →
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};