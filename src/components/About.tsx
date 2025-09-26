import { Award, Globe, Users, TrendingUp, BookOpen, Target } from 'lucide-react';

const stats = [
  { number: '10,000+', label: 'Students Trained', icon: Users },
  { number: '95%', label: 'Success Rate', icon: TrendingUp },
  { number: '50+', label: 'Countries Served', icon: Globe },
  { number: '8.5', label: 'Average Band Score', icon: Award }
];

const values = [
  {
    icon: BookOpen,
    title: 'Excellence in Education',
    description: 'We maintain the highest standards in IELTS preparation with curriculum designed by certified experts.'
  },
  {
    icon: Target,
    title: 'Personalized Learning',
    description: 'Every student receives a customized study plan based on their current level and target band score.'
  },
  {
    icon: Globe,
    title: 'Global Accessibility',
    description: 'Our online platform makes quality IELTS preparation accessible to students worldwide, 24/7.'
  }
];

export const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            About IELTS Academy
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Empowering students worldwide to achieve their IELTS goals through innovative teaching methods, 
            cutting-edge technology, and personalized support.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Our Story</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2018 by a team of experienced IELTS instructors and education technology experts, 
                IELTS Academy was born from a simple mission: to make high-quality IELTS preparation 
                accessible to every student, regardless of their location or background.
              </p>
              <p>
                We recognized that traditional IELTS preparation methods weren't keeping pace with modern 
                learning preferences. Students needed flexible, engaging, and effective ways to prepare 
                for this crucial exam that opens doors to education and career opportunities worldwide.
              </p>
              <p>
                Today, we're proud to have helped over 10,000 students from 50+ countries achieve their 
                target IELTS band scores, with an industry-leading success rate of 95%.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center p-6 bg-card rounded-xl shadow-soft">
                  <Icon className="h-8 w-8 text-primary mx-auto mb-3" />
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-foreground mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="text-center">
                  <div className="inline-flex p-4 rounded-full bg-primary/10 mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-4">{value.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-card rounded-2xl p-8 shadow-soft">
          <h3 className="text-2xl font-bold text-center text-foreground mb-6">Meet Our Expert Team</h3>
          <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
            Our instructors are certified IELTS professionals with years of experience in helping 
            students achieve their target scores. They bring a wealth of knowledge and proven 
            teaching methodologies to our platform.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">DR</span>
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Dr. Sarah Richardson</h4>
              <p className="text-sm text-primary mb-2">Academic Director</p>
              <p className="text-xs text-muted-foreground">PhD in Applied Linguistics, 15+ years IELTS experience</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">MK</span>
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Michael Kumar</h4>
              <p className="text-sm text-primary mb-2">Lead Instructor</p>
              <p className="text-xs text-muted-foreground">Certified IELTS Trainer, 12+ years teaching experience</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">EC</span>
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Emma Chen</h4>
              <p className="text-sm text-primary mb-2">Technology Director</p>
              <p className="text-xs text-muted-foreground">EdTech Specialist, AI in Education Expert</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};