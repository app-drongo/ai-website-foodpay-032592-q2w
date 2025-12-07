'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Users, Zap, Shield } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: 'About Our Platform',
  subtitle: 'Revolutionizing food delivery and payments',
  description:
    "We're building the future of seamless digital experiences, combining cutting-edge technology with user-centric design to create an all-in-one super app that transforms how you order food and make payments.",
  imageUrl:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  imageAlt: 'Modern tech team collaborating',
  missionTitle: 'Our Mission',
  missionText:
    'To simplify everyday transactions and food delivery through innovative technology, making digital experiences more intuitive, secure, and accessible for everyone.',
  features: [
    'Lightning-fast delivery network',
    'Secure payment infrastructure',
    'AI-powered recommendations',
  ],
  stats: [
    { label: 'Active Users', value: '2M+' },
    { label: 'Partner Restaurants', value: '50K+' },
    { label: 'Cities Served', value: '200+' },
  ],
  ctaText: 'Join Our Team',
  ctaHref: '/careers',
  learnMoreText: 'Learn More',
  learnMoreHref: '/about',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleLearnMoreClick = () => {
    navigate(config.learnMoreHref);
  };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-muted">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                data-editable-src="imageUrl"
                width={600}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6">
              <Badge className="bg-primary text-primary-foreground px-6 py-3 text-lg font-semibold shadow-lg">
                Tech-Driven
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center gap-3">
                <Zap className="h-8 w-8 text-primary" />
                <span data-editable="missionTitle">{config.missionTitle}</span>
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                <span data-editable="missionText">{config.missionText}</span>
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {config.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-lg" data-editable={`features[${idx}]`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleCtaClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
              >
                <Users className="h-5 w-5 mr-2" />
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
              <Button
                variant="outline"
                onClick={handleLearnMoreClick}
                data-editable-href="learnMoreHref"
                data-href={config.learnMoreHref}
                className="px-8 py-3 text-lg"
              >
                <span data-editable="learnMoreText">{config.learnMoreText}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-card text-card-foreground rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {config.stats.map((stat, idx) => (
              <Card key={idx} className="bg-background border-border">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-3">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>
                  <div className="text-muted-foreground font-medium">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
