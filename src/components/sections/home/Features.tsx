'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Smartphone, CreditCard, MapPin, Clock, Shield, Zap } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Everything You Need in One App',
  subtitle: 'Discover the power of our super app that combines food delivery and seamless payments',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  features: [
    {
      id: '1',
      icon: 'Smartphone',
      title: 'Smart Food Ordering',
      description:
        'Browse thousands of restaurants, customize your orders, and track delivery in real-time with our intelligent recommendation system.',
      badge: 'Popular',
    },
    {
      id: '2',
      icon: 'CreditCard',
      title: 'Unified Payment System',
      description:
        'Pay for food, bills, and services with one tap. Support for cards, digital wallets, and crypto payments all in one secure platform.',
      badge: 'Secure',
    },
    {
      id: '3',
      icon: 'MapPin',
      title: 'Hyper-Local Discovery',
      description:
        'Find the best local restaurants and deals near you with our advanced location-based recommendations and exclusive partnerships.',
      badge: 'New',
    },
    {
      id: '4',
      icon: 'Clock',
      title: 'Lightning Fast Delivery',
      description:
        'Get your food delivered in under 30 minutes with our optimized delivery network and real-time tracking system.',
      badge: 'Fast',
    },
    {
      id: '5',
      icon: 'Shield',
      title: 'Bank-Grade Security',
      description:
        'Your data and payments are protected with enterprise-level encryption, fraud detection, and biometric authentication.',
      badge: 'Trusted',
    },
    {
      id: '6',
      icon: 'Zap',
      title: 'AI-Powered Experience',
      description:
        'Personalized recommendations, smart reordering, and predictive delivery times powered by advanced machine learning.',
      badge: 'Smart',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Smartphone,
      CreditCard,
      MapPin,
      Clock,
      Shield,
      Zap,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Smartphone;
    return <IconComponent className="h-8 w-8" />;
  };

  const getBadgeVariant = (badge: string) => {
    const variants = {
      Popular: 'default',
      Secure: 'secondary',
      New: 'destructive',
      Fast: 'outline',
      Trusted: 'secondary',
      Smart: 'default',
    };
    return variants[badge as keyof typeof variants] || 'default';
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant={getBadgeVariant(feature.badge) as any} className="text-xs">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-muted text-muted-foreground rounded-lg p-8">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Ready to Transform Your Experience?
            </h3>
            <p className="text-lg mb-6">
              Join millions of users who trust our super app for their daily needs
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
