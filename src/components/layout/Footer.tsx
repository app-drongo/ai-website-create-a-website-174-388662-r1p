import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Scale,
  Shield,
  FileText,
  Users,
} from 'lucide-react';

export default function Footer() {
  const footerSections = [
    {
      title: 'Practice Areas',
      links: [
        { name: 'Corporate Law', href: '#corporate' },
        { name: 'Contract Review', href: '#contracts' },
        { name: 'Employment Law', href: '#employment' },
        { name: 'Intellectual Property', href: '#ip' },
        { name: 'Litigation Support', href: '#litigation' },
        { name: 'Regulatory Compliance', href: '#compliance' },
      ],
    },
    {
      title: 'Services',
      links: [
        { name: 'Legal Consultation', href: '#consultation' },
        { name: 'Document Drafting', href: '#drafting' },
        { name: 'Risk Assessment', href: '#risk' },
        { name: 'Merger & Acquisition', href: '#ma' },
        { name: 'Due Diligence', href: '#diligence' },
        { name: 'Legal Research', href: '#research' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Legal Insights', href: '/insights' },
        { name: 'Case Studies', href: '/cases' },
        { name: 'Legal Updates', href: '/updates' },
        { name: 'Client Portal', href: '/portal' },
        { name: 'Attorney Directory', href: '/attorneys' },
        { name: 'FAQ', href: '/faq' },
      ],
    },
    {
      title: 'Firm',
      links: [
        { name: 'About LegalEdge', href: '#about' },
        { name: 'Our Attorneys', href: '#team' },
        { name: 'Client Testimonials', href: '#testimonials' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Professional Ethics', href: '/ethics' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/legaledge' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/legaledge' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/legaledgesolutions' },
  ];

  return (
    <footer className="bg-background border-t border-border/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <Scale className="size-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">LegalEdge Solutions</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Providing comprehensive legal services to businesses and individuals with expertise,
                integrity, and innovative solutions. Your trusted partner in navigating complex
                legal challenges.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">contact@legaledgesolutions.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">+1 (555) LAW-EDGE</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">1200 Legal Plaza, Downtown District</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Legal Updates & Insights</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Receive monthly legal insights and regulatory updates. Attorney-client privilege
                protected.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/50 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 LegalEdge Solutions. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Licensed to practice law in multiple jurisdictions
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Connect:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-border/30">
            <Link
              href="/bar-admissions"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Bar Admissions
            </Link>
            <Link
              href="/professional-liability"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Professional Liability
            </Link>
            <Link
              href="/client-confidentiality"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Client Confidentiality
            </Link>
            <Link
              href="/emergency-legal"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              24/7 Emergency Legal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
