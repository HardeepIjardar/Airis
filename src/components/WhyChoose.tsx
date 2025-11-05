import { Zap, Globe, TrendingUp } from "lucide-react";

const WhyChoose = () => {
  const reasons = [
    {
      icon: Zap,
      title: "AI + Human Creativity",
      description:
        "Smart automation meets human storytelling. We combine the precision of AI with the art of creative strategy.",
    },
    {
      icon: Globe,
      title: "Full Ecosystem Support",
      description:
        "From idea to launch, we handle everything. Tech, design, marketing, analytics — all under one roof.",
    },
    {
      icon: TrendingUp,
      title: "Results That Scale",
      description:
        "Data-backed growth strategies that actually convert. We optimize for performance, not just vanity metrics.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/5 via-brand-purple/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Why <span className="gradient-text">Brands Trust</span> Airis
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              We're not just another agency. We're your growth partner.
            </p>
          </div>

          {/* Reasons Grid */}
          <div className="grid md:grid-cols-3 gap-12">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className="text-center group animate-scale-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-indigo to-brand-purple mb-6 group-hover:animate-glow-pulse">
                  <reason.icon className="w-10 h-10 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-heading font-bold mb-4">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>

          {/* Visual Element - Optional Infographic */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full glass-panel animate-fade-in">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-indigo animate-pulse" />
                <span className="font-medium">Strategy</span>
              </div>
              <div className="w-8 h-px bg-gradient-to-r from-brand-indigo to-brand-blue" />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-blue animate-pulse" style={{ animationDelay: "0.5s" }} />
                <span className="font-medium">Build</span>
              </div>
              <div className="w-8 h-px bg-gradient-to-r from-brand-blue to-brand-purple" />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-purple animate-pulse" style={{ animationDelay: "1s" }} />
                <span className="font-medium">Scale</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
