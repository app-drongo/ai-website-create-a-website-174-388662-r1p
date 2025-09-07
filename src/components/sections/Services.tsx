import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Scale,
  FileText,
  Users,
  Shield,
  Building,
  Briefcase,
  Gavel,
  UserCheck,
} from 'lucide-react';

export default function ServicesListDescriptions() {
  const services = [
    {
      id: 'corporate-law',
      title: 'Corporate Law & Business Formation',
      description: 'Comprehensive legal support for business establishment and growth',
      longDescription:
        'Our corporate law practice helps entrepreneurs and established businesses navigate complex legal requirements. From entity formation to corporate governance, we provide strategic legal counsel that protects your interests and facilitates growth.',
      icon: Building,
      benefits: [
        'LLC and Corporation formation',
        'Contract drafting and negotiation',
        'Merger and acquisition support',
        'Corporate compliance and governance',
      ],
      pricing: 'Starting at $2,500 per matter',
      timeline: '2-4 weeks typical completion',
      featured: true,
      badge: 'Most Requested',
    },
    {
      id: 'employment-law',
      title: 'Employment Law & HR Compliance',
      description: 'Protecting your workforce and business relationships',
      longDescription:
        'Navigate the complexities of employment law with confidence. We help businesses create compliant policies, handle disputes, and maintain positive employee relations while protecting against legal risks.',
      icon: Users,
      benefits: [
        'Employee handbook development',
        'Workplace discrimination defense',
        'Wage and hour compliance',
        'Executive compensation planning',
      ],
      pricing: 'Retainer agreements available',
      timeline: 'Ongoing support available',
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property Protection',
      description: 'Safeguard your innovations and creative assets',
      longDescription:
        'Protect your most valuable business assets with comprehensive IP services. We handle trademark registration, patent applications, copyright protection, and IP litigation to secure your competitive advantage.',
      icon: Shield,
      benefits: [
        'Trademark and patent registration',
        'Copyright protection strategies',
        'IP portfolio management',
        'Infringement litigation support',
      ],
      pricing: 'Starting at $1,500 per application',
      timeline: '3-12 months depending on complexity',
    },
    {
      id: 'litigation-defense',
      title: 'Business Litigation & Dispute Resolution',
      description: 'Aggressive representation for complex business disputes',
      longDescription:
        'When disputes arise, our experienced litigators provide strategic representation in state and federal courts. We handle contract disputes, partnership conflicts, and commercial litigation with a focus on achieving favorable outcomes.',
      icon: Gavel,
      benefits: [
        'Contract dispute resolution',
        'Partnership and shareholder disputes',
        'Commercial litigation representation',
        'Alternative dispute resolution',
      ],
      pricing: 'Contingency and hourly rates available',
      timeline: '6-18 months typical duration',
      badge: 'Proven Results',
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Legal Practice Areas
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Expert Legal Services for
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Modern Businesses
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive legal solutions designed to protect your business interests and drive
            sustainable growth
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div key={service.id}>
                <div
                  className={`
                  group relative overflow-hidden rounded-2xl
                  ${
                    service.featured
                      ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8'
                      : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}
                >
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div
                        className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${
                          service.featured
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-primary/10 text-primary'
                        }
                      `}
                      >
                        <Icon className="size-7" />
                      </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">{service.title}</h3>
                        {service.badge && (
                          <Badge variant={service.featured ? 'default' : 'secondary'}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">{service.description}</p>

                      {service.longDescription && (
                        <p className="text-muted-foreground">{service.longDescription}</p>
                      )}

                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Investment:</span>
                            <span className="text-sm font-semibold">{service.pricing}</span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timeline:</span>
                            <span className="text-sm font-semibold">{service.timeline}</span>
                          </div>
                        )}
                      </div>

                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button
                          variant={service.featured ? 'default' : 'outline'}
                          className="group/btn"
                        >
                          Free Consultation
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Separator between items */}
                {index < services.length - 1 && <Separator className="my-8" />}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Complex Legal Matter?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Every business faces unique legal challenges. Our experienced attorneys provide
            personalized strategies tailored to your specific situation and industry requirements.
          </p>
          <Button size="lg">
            Schedule Strategic Review
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
