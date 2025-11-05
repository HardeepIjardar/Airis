import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowUpRight, TrendingUp } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Platform Redesign",
      description:
        "Complete rebuild of e-commerce infrastructure with AI-powered recommendations.",
      results: "+200% ROI, 3x conversion rate",
      metric: "200%",
      metricLabel: "ROI Increase",
    },
    {
      title: "SaaS Marketing Automation",
      description:
        "End-to-end marketing automation system with predictive analytics and lead scoring.",
      results: "5,000+ qualified leads/month",
      metric: "5K+",
      metricLabel: "Monthly Leads",
    },
    {
      title: "Mobile App MVP Launch",
      description:
        "React Native app with Firebase backend, launched in 8 weeks with 10K+ downloads.",
      results: "10,000+ downloads in first month",
      metric: "10K+",
      metricLabel: "Downloads",
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Real <span className="gradient-text">Results</span>. Real Growth.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Success stories from brands that chose to rise with Airis.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="card-elegant p-8 glass-panel group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Metric Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-brand-indigo to-brand-purple text-white text-sm font-bold mb-6">
                  <TrendingUp className="w-4 h-4" />
                  {project.metric}
                </div>

                <h3 className="text-2xl font-heading font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-primary">
                    {project.metricLabel}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {project.results}
                  </p>
                </div>

                <button className="mt-6 text-primary font-medium inline-flex items-center gap-2 group/btn hover:gap-3 transition-all">
                  View Case Study
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </Card>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center animate-fade-in">
            <Button className="btn-hero group">
              View All Case Studies
              <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
