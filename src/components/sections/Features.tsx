import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Scale,
  Shield,
  FileText,
  Users,
  Clock,
  Award,
  Briefcase,
  Phone,
  CheckCircle,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Scale,
      title: 'Constitutional Law Expertise',
      description:
        'Comprehensive constitutional litigation and civil rights defense with proven track record in federal courts.',
      badge: 'Civil Rights',
    },
    {
      icon: Shield,
      title: 'Corporate Legal Protection',
      description:
        'Strategic business law counsel including contract negotiation, compliance, and risk management solutions.',
      badge: 'Business Law',
    },
    {
      icon: FileText,
      title: 'Contract Drafting & Review',
      description:
        'Meticulous contract analysis and drafting services to protect your interests and minimize legal exposure.',
      badge: 'Contracts',
    },
    {
      icon: Users,
      title: 'Employment Law Advocacy',
      description:
        'Dedicated representation for workplace disputes, discrimination claims, and employment contract negotiations.',
      badge: 'Employment',
    },
    {
      icon: Clock,
      title: 'Rapid Response Legal Team',
      description:
        'Emergency legal support available within 2 hours for urgent matters requiring immediate attention.',
      badge: 'Emergency',
    },
    {
      icon: Award,
      title: 'Intellectual Property Defense',
      description:
        'Patent, trademark, and copyright protection services to safeguard your valuable intellectual assets.',
      badge: 'IP Law',
    },
    {
      icon: Briefcase,
      title: 'Litigation Management',
      description:
        'Aggressive courtroom representation with strategic case preparation and settlement negotiation expertise.',
      badge: 'Litigation',
    },
    {
      icon: Phone,
      title: 'Direct Attorney Access',
      description:
        'Speak directly with your assigned attorney, not paralegals or assistants, for personalized legal guidance.',
      badge: 'Access',
    },
    {
      icon: CheckCircle,
      title: 'Regulatory Compliance',
      description:
        'Navigate complex regulatory frameworks with confidence through our specialized compliance advisory services.',
      badge: 'Compliance',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Legal Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Legal Solutions
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Tailored to Your Needs
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From complex litigation to routine legal matters, our experienced attorneys deliver
            strategic counsel and aggressive representation across all practice areas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Need immediate legal assistance or want to discuss your case?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Free Consultation
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Practice Areas
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
