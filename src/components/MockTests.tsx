import { Clock, BookOpen, BarChart3, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const mockTestFeatures = [
  {
    icon: Clock,
    title: 'Timed Practice',
    description: 'Complete tests under real IELTS exam conditions with precise timing'
  },
  {
    icon: BookOpen,
    title: 'All Four Skills',
    description: 'Comprehensive testing of Listening, Reading, Writing, and Speaking'
  },
  {
    icon: BarChart3,
    title: 'Detailed Analytics',
    description: 'In-depth performance analysis with band score predictions'
  },
  {
    icon: Users,
    title: 'Expert Review',
    description: 'Professional feedback from certified IELTS instructors'
  }
];

const testPackages = [
  {
    name: 'Basic Package',
    tests: 5,
    price: '$49',
    features: ['5 Full-length tests', 'Instant results', 'Basic analytics', 'Email support']
  },
  {
    name: 'Premium Package',
    tests: 15,
    price: '$99',
    features: ['15 Full-length tests', 'Detailed feedback', 'Advanced analytics', 'Speaking assessment', 'Priority support'],
    popular: true
  },
  {
    name: 'Ultimate Package',
    tests: 30,
    price: '$149',
    features: ['30 Full-length tests', 'Expert review', 'Personalized study plan', '1-on-1 consultation', '24/7 support']
  }
];

export const MockTests = () => {
  return (
    <section id="tests" className="py-20 bg-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            IELTS Mock Tests
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Practice with authentic IELTS-style tests designed by experts. Get familiar with the exam format, 
            improve your timing, and track your progress with our comprehensive mock test platform.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {mockTestFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="text-center">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Test Packages */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-foreground mb-12">Choose Your Test Package</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testPackages.map((pkg, index) => (
              <Card key={pkg.name} className={`relative ${pkg.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  <CardDescription className="text-3xl font-bold text-primary">
                    {pkg.price}
                    <span className="text-sm font-normal text-muted-foreground">/{pkg.tests} tests</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant={pkg.popular ? "primary" : "outline"} 
                    className="w-full"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-card rounded-2xl p-8 shadow-soft">
          <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Test Your Skills?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Take a free sample test to experience our platform and see how you perform. 
            No registration required for the demo test.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Take Free Sample Test
            </Button>
            <Button variant="outline" size="lg">
              View Sample Questions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};