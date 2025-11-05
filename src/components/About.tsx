import { Brain, Code, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description:
        "Leverage cutting-edge artificial intelligence to unlock data-driven strategies and automated solutions.",
    },
    {
      icon: Code,
      title: "Full-Stack Tech Development",
      description:
        "From web apps to mobile platforms, we build scalable, performant digital products end-to-end.",
    },
    {
      icon: Target,
      title: "Data-Driven Marketing",
      description:
        "Performance campaigns optimized with analytics and automation for maximum ROI and growth.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Focus. <span className="gradient-text">Innovate</span>. Rise.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              At Airis Digital Solutions, we blend Artificial Intelligence,
              full-stack technology, and creative strategy to deliver digital
              experiences that drive measurable growth. From building apps to
              scaling brands, we help you rise with clarity and focus.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <Card
                key={item.title}
                className="card-elegant p-8 glass-panel group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-indigo to-brand-purple flex items-center justify-center group-hover:animate-glow-pulse">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-heading font-bold mb-4">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
