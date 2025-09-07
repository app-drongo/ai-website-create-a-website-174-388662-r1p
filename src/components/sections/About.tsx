import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Scale,
} from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Scale,
      title: 'Justice-Focused',
      description:
        "We're committed to ensuring equal access to quality legal representation for businesses and individuals across all sectors.",
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description:
        'We leverage cutting-edge legal technology and proven strategies to deliver measurable outcomes for our clients.',
    },
    {
      icon: Heart,
      title: 'Client-Centered',
      description:
        'Your legal challenges become our priority. We build every strategy around your specific needs and business objectives.',
    },
    {
      icon: Globe,
      title: 'Comprehensive Coverage',
      description:
        "From corporate law to litigation, we're helping businesses and individuals navigate complex legal landscapes nationwide.",
    },
  ];

  const stats = [
    { value: '2020', label: 'Established', icon: Award },
    { value: '500+', label: 'Cases Won', icon: Users },
    { value: '98%', label: 'Success Rate', icon: TrendingUp },
    { value: '15+', label: 'Practice Areas', icon: Globe },
  ];

  const team = [
    {
      name: 'Victoria Sterling',
      role: 'Managing Partner',
      image: 'VS',
      bio: 'Former BigLaw partner. 20+ years in corporate litigation and M&A transactions.',
    },
    {
      name: 'Marcus Thompson',
      role: 'Senior Partner',
      image: 'MT',
      bio: 'Ex-federal prosecutor. Expert in white-collar defense and regulatory compliance.',
    },
    {
      name: 'Diana Rodriguez',
      role: 'Employment Law Partner',
      image: 'DR',
      bio: 'Award-winning employment attorney with Fortune 500 company experience.',
    },
    {
      name: 'James Chen',
      role: 'Intellectual Property Partner',
      image: 'JC',
      bio: 'Former USPTO examiner. Specializes in patent prosecution and IP litigation.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About LegalEdge Solutions
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Redefining Excellence in
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Legal Services
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're a forward-thinking legal firm combining traditional expertise with innovative
            approaches to deliver exceptional results for our corporate and individual clients.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Foundation</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2020 by a team of accomplished attorneys, we recognized the need for a
                legal firm that combines deep expertise with modern efficiency and transparent
                client communication.
              </p>
              <p>
                After decades of experience at top-tier firms and government agencies, we knew
                clients deserved better: faster responses, clearer strategies, and more predictable
                outcomes.
              </p>
              <p>
                Today, we're proud to represent over 500 satisfied clients, from emerging startups
                to established enterprises, helping them navigate complex legal challenges with
                confidence.
              </p>
            </div>
            <Button className="group">
              Schedule Free Consultation
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Excellence in legal representation shouldn't be a luxury reserved for the
                      few."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">
                      - Victoria Sterling, Managing Partner
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-border/50 hover:border-primary/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Core Values</h3>
            <p className="text-muted-foreground">
              The fundamental principles that guide our legal practice and client relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Legal Team</h3>
            <p className="text-muted-foreground">
              Experienced attorneys with proven track records, working collaboratively to achieve
              your legal objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              View All Attorneys
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "LegalEdge Solutions transformed our approach to compliance and risk management.
                Their strategic guidance helped us avoid costly litigation and streamline our
                operations."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  RK
                </div>
                <div className="text-left">
                  <div className="font-semibold">Robert Kim</div>
                  <div className="text-sm text-muted-foreground">CEO, TechVenture Corp</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
